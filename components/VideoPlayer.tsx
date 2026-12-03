'use client';

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AlertCircle,
  Captions,
  ExternalLink,
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Lesson } from '@/types/lms';
import { formatTimecode } from '@/utils/format';

export interface VideoPlayerHandle {
  seekTo: (seconds: number, autoPlay?: boolean) => void;
}

interface VideoPlayerProps {
  lesson: Lesson;
  courseTitle: string;
  accentColor: string;
  initialTimeSec: number;
  onTimeUpdate: (currentTime: number, duration: number) => void;
  onPersistPosition: (currentTime: number) => void;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 2] as const;

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  setPlaybackRate: (suggestedRate: number) => void;
  getPlaybackRate: () => number;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: string | HTMLElement,
    options: {
      videoId?: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number | undefined>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onPlaybackRateChange?: (event: { data: number }) => void;
        onError?: (event: { data?: number }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

interface WindowWithYT extends Window {
  YT?: YTNamespace;
  onYouTubeIframeAPIReady?: () => void;
}

const ytReadyListeners = new Set<() => void>();
let ytApiScriptInjected = false;

function loadYouTubeIframeApi(onLoaded: () => void): () => void {
  const win = window as WindowWithYT;
  if (win.YT?.Player) {
    onLoaded();
    return () => {};
  }

  ytReadyListeners.add(onLoaded);

  if (!ytApiScriptInjected) {
    ytApiScriptInjected = true;
    const prevCallback = win.onYouTubeIframeAPIReady;
    win.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') prevCallback();
      ytReadyListeners.forEach((cb) => cb());
      ytReadyListeners.clear();
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    }
  }

  return () => {
    ytReadyListeners.delete(onLoaded);
  };
}

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const embedMatch = url.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) return embedMatch[1];
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) return shortMatch[1];
  return null;
}

export const VideoPlayer = forwardRef<VideoPlayerHandle, VideoPlayerProps>(function VideoPlayer(
  { lesson, courseTitle, initialTimeSec, onTimeUpdate, onPersistPosition },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ytHostRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrubberRef = useRef<HTMLDivElement>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const pendingSeekRef = useRef<{ seconds: number; autoPlay: boolean } | null>(null);

  // Stabilize callback refs so parent state updates never tear down the active YouTube player.
  const onTimeUpdateRef = useRef(onTimeUpdate);
  const onPersistPositionRef = useRef(onPersistPosition);
  useEffect(() => {
    onTimeUpdateRef.current = onTimeUpdate;
  }, [onTimeUpdate]);
  useEffect(() => {
    onPersistPositionRef.current = onPersistPosition;
  }, [onPersistPosition]);

  const youtubeId = useMemo(() => extractYouTubeId(lesson.videoUrl), [lesson.videoUrl]);
  const isYouTube = Boolean(youtubeId);

  const safeInitialTime = useMemo(
    () =>
      Number.isFinite(initialTimeSec) && initialTimeSec > 0
        ? Math.floor(Math.min(initialTimeSec, Math.max(0, (lesson.durationSec || 60) - 1)))
        : 0,
    [initialTimeSec, lesson.durationSec]
  );

  // Capture initial start time once per lesson mount so live progress doesn't reload the iframe.
  const mountStartSecRef = useRef(safeInitialTime);

  const [usePlainEmbedFallback, setUsePlainEmbedFallback] = useState(false);
  const [fallbackSeekSec, setFallbackSeekSec] = useState(safeInitialTime);
  const [fallbackAutoPlay, setFallbackAutoPlay] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(safeInitialTime);
  const [duration, setDuration] = useState(lesson.durationSec || 60);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [volume, setVolume] = useState<number>(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hoverScrub, setHoverScrub] = useState<{ xPct: number; timeSec: number } | null>(null);
  const [hasAppliedInitialSeek, setHasAppliedInitialSeek] = useState(false);

  const currentTimeRef = useRef(safeInitialTime);
  const isPlayingRef = useRef(false);
  const playbackRateRef = useRef(1);
  const volumeRef = useRef(0.85);
  const isMutedRef = useRef(false);
  const durationRef = useRef(lesson.durationSec || 60);

  useEffect(() => {
    currentTimeRef.current = currentTime;
  }, [currentTime]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    playbackRateRef.current = playbackRate;
    if (isYouTube && ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.setPlaybackRate(playbackRate);
      } catch {
        // Ignore unsupported rate errors
      }
    } else if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [isYouTube, playbackRate]);

  useEffect(() => {
    durationRef.current = duration;
  }, [duration]);

  useEffect(() => {
    volumeRef.current = volume;
    isMutedRef.current = isMuted;
    if (isYouTube && ytPlayerRef.current && ytReadyRef.current) {
      try {
        if (isMuted || volume === 0) {
          ytPlayerRef.current.mute();
        } else {
          ytPlayerRef.current.unMute();
          ytPlayerRef.current.setVolume(Math.round(volume * 100));
        }
      } catch {
        // Ignore player state errors
      }
    } else if (videoRef.current) {
      videoRef.current.volume = isMuted ? 0 : volume;
      videoRef.current.muted = isMuted;
    }
  }, [isYouTube, volume, isMuted]);

  const plainYoutubeEmbedSrc = useMemo(() => {
    if (!youtubeId) return '';
    const params = new URLSearchParams({
      rel: '0',
      modestbranding: '1',
      playsinline: '1',
    });
    if (fallbackSeekSec > 0) {
      params.set('start', String(Math.floor(fallbackSeekSec)));
    }
    if (fallbackAutoPlay) {
      params.set('autoplay', '1');
    }
    return `https://www.youtube.com/embed/${youtubeId}?${params.toString()}`;
  }, [youtubeId, fallbackSeekSec, fallbackAutoPlay]);

  // Mount YouTube IFrame API cleanly inside a dedicated non-React child node so StrictMode double-mounts never destroy an active iframe.
  useEffect(() => {
    if (!isYouTube || !youtubeId || usePlainEmbedFallback || videoError) return;

    const host = ytHostRef.current;
    if (!host) return;

    let cancelled = false;
    ytReadyRef.current = false;
    ytPlayerRef.current = null;
    host.innerHTML = '';

    const mountEl = document.createElement('div');
    mountEl.className = 'w-full h-full';
    host.appendChild(mountEl);

    // If YT JS API is blocked or fails to load within 3s, automatically switch to direct standard iframe embed.
    const apiTimeout = window.setTimeout(() => {
      if (!cancelled && !ytReadyRef.current) {
        setUsePlainEmbedFallback(true);
      }
    }, 3000);

    const cleanupApiListener = loadYouTubeIframeApi(() => {
      if (cancelled) return;
      const win = window as WindowWithYT;
      const YT = win.YT;
      if (!YT?.Player) {
        setUsePlainEmbedFallback(true);
        return;
      }

      try {
        const player = new YT.Player(mountEl, {
          videoId: youtubeId,
          width: '100%',
          height: '100%',
          playerVars: {
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            enablejsapi: 1,
            ...(mountStartSecRef.current > 0 ? { start: mountStartSecRef.current } : {}),
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              window.clearTimeout(apiTimeout);
              ytPlayerRef.current = event.target;
              ytReadyRef.current = true;

              try {
                const iframeNode = host.querySelector('iframe');
                if (iframeNode) {
                  iframeNode.setAttribute('title', `${courseTitle} — ${lesson.title}`);
                  iframeNode.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
                  iframeNode.setAttribute(
                    'allow',
                    'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                  );
                  iframeNode.setAttribute('allowfullscreen', 'true');
                  iframeNode.style.width = '100%';
                  iframeNode.style.height = '100%';
                  iframeNode.style.border = '0';
                }

                const realDur = event.target.getDuration();
                if (Number.isFinite(realDur) && realDur > 0) {
                  setDuration(realDur);
                  durationRef.current = realDur;
                }
                if (isMutedRef.current || volumeRef.current === 0) {
                  event.target.mute();
                } else {
                  event.target.unMute();
                  event.target.setVolume(Math.round(volumeRef.current * 100));
                }
                event.target.setPlaybackRate(playbackRateRef.current);

                if (pendingSeekRef.current) {
                  const { seconds, autoPlay } = pendingSeekRef.current;
                  pendingSeekRef.current = null;
                  event.target.seekTo(seconds, true);
                  if (autoPlay) {
                    event.target.playVideo();
                  }
                }
              } catch {
                // Ignore transient YT API read issues
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const PLAYING = YT.PlayerState?.PLAYING ?? 1;
              const PAUSED = YT.PlayerState?.PAUSED ?? 2;
              const ENDED = YT.PlayerState?.ENDED ?? 0;

              if (event.data === PLAYING) {
                setIsPlaying(true);
                try {
                  const d = event.target.getDuration();
                  if (Number.isFinite(d) && d > 0) {
                    setDuration(d);
                    durationRef.current = d;
                  }
                } catch {
                  // Ignore
                }
              } else if (event.data === PAUSED) {
                setIsPlaying(false);
                try {
                  const t = event.target.getCurrentTime();
                  if (Number.isFinite(t)) {
                    setCurrentTime(t);
                    currentTimeRef.current = t;
                    onPersistPositionRef.current(t);
                  }
                } catch {
                  onPersistPositionRef.current(currentTimeRef.current);
                }
              } else if (event.data === ENDED) {
                setIsPlaying(false);
                const endDur = durationRef.current;
                setCurrentTime(endDur);
                currentTimeRef.current = endDur;
                onTimeUpdateRef.current(endDur, endDur);
                onPersistPositionRef.current(endDur);
              }
            },
            onPlaybackRateChange: (event) => {
              if (!cancelled && Number.isFinite(event.data)) {
                setPlaybackRate(event.data);
              }
            },
            onError: (event) => {
              if (cancelled) return;
              window.clearTimeout(apiTimeout);
              const code = event?.data;
              // Error 153/2/5 often resolves via plain iframe embed without JS API parameters.
              if (code === 153 || code === 2 || code === 5) {
                setUsePlainEmbedFallback(true);
              } else {
                setVideoError(true);
              }
            },
          },
        });
        ytPlayerRef.current = player;
      } catch {
        setUsePlainEmbedFallback(true);
      }
    });

    return () => {
      cancelled = true;
      window.clearTimeout(apiTimeout);
      cleanupApiListener();
      if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === 'function') {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore destroy errors on unmount
        }
      }
      ytPlayerRef.current = null;
      ytReadyRef.current = false;
      host.innerHTML = '';
    };
  }, [courseTitle, isYouTube, lesson.title, usePlainEmbedFallback, videoError, youtubeId]);

  // Poll YouTube player currentTime while playing to drive synced transcript & captions
  useEffect(() => {
    if (!isYouTube || !isPlaying || usePlainEmbedFallback) return;

    const timer = window.setInterval(() => {
      const player = ytPlayerRef.current;
      if (!player || !ytReadyRef.current) return;
      try {
        const t = player.getCurrentTime();
        const d = player.getDuration();
        const effectiveDur = Number.isFinite(d) && d > 0 ? d : durationRef.current;
        if (Number.isFinite(d) && d > 0 && Math.abs(d - durationRef.current) > 0.5) {
          setDuration(d);
          durationRef.current = d;
        }
        if (Number.isFinite(t) && t >= 0) {
          setCurrentTime(t);
          currentTimeRef.current = t;
          onTimeUpdateRef.current(t, effectiveDur);
        }
      } catch {
        // Ignore polling errors
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, [isPlaying, isYouTube, usePlainEmbedFallback]);

  // Persist resume timestamp every 2s while playing and on unmount
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      onPersistPositionRef.current(currentTimeRef.current);
    }, 2000);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      onPersistPositionRef.current(currentTimeRef.current);
    };
  }, [lesson.id]);

  const seekToTime = useCallback(
    (seconds: number, autoPlay?: boolean) => {
      const maxDur = durationRef.current > 0 ? durationRef.current : lesson.durationSec || 60;
      const clamped = Math.max(0, Math.min(seconds, maxDur));
      setCurrentTime(clamped);
      currentTimeRef.current = clamped;
      onTimeUpdateRef.current(clamped, maxDur);
      onPersistPositionRef.current(clamped);

      if (isYouTube) {
        if (usePlainEmbedFallback) {
          setFallbackSeekSec(Math.floor(clamped));
          setFallbackAutoPlay(Boolean(autoPlay));
          return;
        }
        if (ytPlayerRef.current && ytReadyRef.current) {
          try {
            ytPlayerRef.current.seekTo(clamped, true);
            if (autoPlay) {
              ytPlayerRef.current.playVideo();
              setIsPlaying(true);
            }
          } catch {
            pendingSeekRef.current = { seconds: clamped, autoPlay: Boolean(autoPlay) };
          }
        } else {
          pendingSeekRef.current = { seconds: clamped, autoPlay: Boolean(autoPlay) };
        }
        return;
      }

      if (videoRef.current) {
        try {
          videoRef.current.currentTime = clamped;
          if (autoPlay) {
            const playPromise = videoRef.current.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch(() => {});
            }
            setIsPlaying(true);
          }
        } catch {
          // Ignore seek errors before metadata
        }
      }
    },
    [isYouTube, lesson.durationSec, usePlainEmbedFallback]
  );

  useImperativeHandle(
    ref,
    () => ({
      seekTo: (seconds: number, autoPlay = true) => {
        seekToTime(seconds, autoPlay);
      },
    }),
    [seekToTime]
  );

  const togglePlay = useCallback(() => {
    if (isYouTube) {
      if (usePlainEmbedFallback) {
        setFallbackAutoPlay((prev) => !prev);
        return;
      }
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          if (isPlayingRef.current) {
            ytPlayerRef.current.pauseVideo();
            setIsPlaying(false);
            onPersistPositionRef.current(currentTimeRef.current);
          } else {
            ytPlayerRef.current.playVideo();
            setIsPlaying(true);
          }
        } catch {
          // Ignore transient YT errors
        }
      } else {
        pendingSeekRef.current = {
          seconds: currentTimeRef.current,
          autoPlay: !isPlayingRef.current,
        };
      }
      return;
    }

    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused || vid.ended) {
      if (vid.ended) {
        vid.currentTime = 0;
        setCurrentTime(0);
      }
      vid.playbackRate = playbackRateRef.current;
      const p = vid.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => setVideoError(true));
      }
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
      onPersistPositionRef.current(vid.currentTime);
    }
  }, [isYouTube, usePlainEmbedFallback]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        seekToTime(currentTimeRef.current - 5);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        seekToTime(currentTimeRef.current + 5);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [seekToTime, togglePlay]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  const activeCaption = useMemo(() => {
    return lesson.transcript.find(
      (seg) => currentTime >= seg.startSec && currentTime < seg.endSec
    );
  }, [lesson.transcript, currentTime]);

  const progressPct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const handleScrubberClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = scrubberRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seekToTime(ratio * duration);
  };

  const handleScrubberMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = scrubberRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setHoverScrub({
      xPct: ratio * 100,
      timeSec: ratio * duration,
    });
  };

  const watchOnYouTubeUrl = youtubeId
    ? `https://www.youtube.com/watch?v=${youtubeId}`
    : lesson.videoUrl;

  return (
    <div
      ref={containerRef}
      className={`relative bg-slate-950 rounded-xl overflow-hidden border border-slate-800 select-none group ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none border-none flex flex-col justify-center' : ''
      }`}
    >
      <div className="relative w-full aspect-video bg-black flex items-center justify-center">
        {videoError ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-950 text-slate-200 space-y-3">
            <AlertCircle className="w-8 h-8 text-amber-400" />
            <div className="space-y-1 max-w-md">
              <p className="text-sm font-semibold text-white">
                Video embed blocked by browser or channel settings
              </p>
              <p className="text-xs text-slate-400">
                Try the direct embed mode or watch this lecture directly on YouTube.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setVideoError(false);
                  setUsePlainEmbedFallback(true);
                }}
                className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white cursor-pointer"
              >
                Try Direct Embed
              </button>
              <a
                href={watchOnYouTubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs font-medium text-white"
              >
                <span>Open Lecture on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ) : isYouTube ? (
          usePlainEmbedFallback ? (
            <iframe
              key={plainYoutubeEmbedSrc}
              src={plainYoutubeEmbedSrc}
              title={`${courseTitle} — ${lesson.title}`}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div ref={ytHostRef} className="w-full h-full" />
          )
        ) : (
          <div className="w-full h-full relative cursor-pointer" onClick={togglePlay}>
            <video
              ref={videoRef}
              src={lesson.videoUrl}
              controls={false}
              playsInline
              preload="metadata"
              className="w-full h-full object-contain bg-black"
              onLoadedMetadata={(e) => {
                const vid = e.currentTarget;
                const realDur =
                  Number.isFinite(vid.duration) && vid.duration > 0
                    ? vid.duration
                    : lesson.durationSec;
                setDuration(realDur);
                durationRef.current = realDur;

                if (!hasAppliedInitialSeek && safeInitialTime > 0) {
                  const safeResume = Math.min(safeInitialTime, Math.max(0, realDur - 1));
                  vid.currentTime = safeResume;
                  setCurrentTime(safeResume);
                  currentTimeRef.current = safeResume;
                  setHasAppliedInitialSeek(true);
                }
              }}
              onTimeUpdate={(e) => {
                const vid = e.currentTarget;
                const dur =
                  Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : duration;
                setCurrentTime(vid.currentTime);
                currentTimeRef.current = vid.currentTime;
                onTimeUpdateRef.current(vid.currentTime, dur);
              }}
              onEnded={() => {
                setIsPlaying(false);
                onTimeUpdateRef.current(durationRef.current, durationRef.current);
                onPersistPositionRef.current(durationRef.current);
              }}
              onError={() => setVideoError(true)}
            />

            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30 transition-opacity">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  aria-label="Play lesson video"
                  className="w-16 h-16 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
                >
                  <Play className="w-7 h-7 fill-slate-900 ml-0.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {!videoError && captionsEnabled && activeCaption && (
          <div
            className="absolute bottom-14 left-1/2 -translate-x-1/2 max-w-[90%] px-4 py-1.5 rounded-lg bg-slate-950/90 text-white text-xs sm:text-sm font-medium text-center leading-snug pointer-events-none border border-white/10 shadow-md"
            role="region"
            aria-live="polite"
            aria-label="Closed captions"
          >
            {activeCaption.text}
          </div>
        )}
      </div>

      <div
        className="bg-slate-900 text-slate-100 px-3 sm:px-4 pt-2 pb-3 border-t border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          ref={scrubberRef}
          onClick={handleScrubberClick}
          onMouseMove={handleScrubberMove}
          onMouseLeave={() => setHoverScrub(null)}
          role="slider"
          aria-label="Seek video timeline"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(currentTime)}
          aria-valuetext={`${formatTimecode(currentTime)} of ${formatTimecode(duration)}`}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') seekToTime(currentTime - 5);
            if (e.key === 'ArrowRight') seekToTime(currentTime + 5);
          }}
          className="relative h-6 flex items-center cursor-pointer group/scrub rounded focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          {hoverScrub && (
            <div
              style={{ left: `${hoverScrub.xPct}%` }}
              className="absolute -top-8 -translate-x-1/2 px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-xs font-mono-tabular text-white pointer-events-none whitespace-nowrap"
            >
              {formatTimecode(hoverScrub.timeSec)}
            </div>
          )}
          <div className="w-full h-1.5 group-hover/scrub:h-2 transition-all bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-500 rounded-full transition-[width] duration-75"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div
            className="absolute w-3.5 h-3.5 rounded-full bg-white shadow border border-slate-300 -translate-x-1/2 pointer-events-none opacity-0 group-hover/scrub:opacity-100 transition-opacity"
            style={{ left: `${progressPct}%` }}
          />
        </div>

        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              title={isPlaying ? 'Pause' : 'Play'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-800 text-white transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => seekToTime(currentTime - 10)}
              aria-label="Skip back 10 seconds"
              title="Back 10 seconds"
              className="inline-flex items-center gap-1 px-2.5 h-10 rounded-lg hover:bg-slate-800 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back 10s</span>
            </button>

            <button
              type="button"
              onClick={() => seekToTime(currentTime + 10)}
              aria-label="Skip forward 10 seconds"
              title="Forward 10 seconds"
              className="inline-flex items-center gap-1 px-2.5 h-10 rounded-lg hover:bg-slate-800 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Fwd 10s</span>
            </button>

            <span className="ml-1 text-xs font-mono-tabular text-slate-300 whitespace-nowrap shrink-0">
              {formatTimecode(currentTime)} <span className="text-slate-500">/</span>{' '}
              {formatTimecode(duration)}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="hidden sm:flex items-center gap-1.5 mr-1">
              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted || volume === 0 ? 'Unmute audio' : 'Mute audio'}
                title={isMuted || volume === 0 ? 'Unmute' : 'Mute'}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-slate-400" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setVolume(val);
                  if (val > 0 && isMuted) setIsMuted(false);
                }}
                aria-label="Audio volume"
                className="w-16 accent-sky-500 cursor-pointer"
              />
            </div>

            <label className="sr-only" htmlFor="playback-speed-select">
              Playback speed
            </label>
            <select
              id="playback-speed-select"
              value={playbackRate}
              onChange={(e) => setPlaybackRate(Number(e.target.value))}
              aria-label="Playback speed"
              title="Playback speed"
              className="h-10 px-2.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono-tabular text-slate-100 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              {SPEED_OPTIONS.map((rate) => (
                <option key={rate} value={rate}>
                  {rate}x
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setCaptionsEnabled((prev) => !prev)}
              aria-pressed={captionsEnabled}
              aria-label={captionsEnabled ? 'Turn off captions' : 'Turn on captions'}
              className={`inline-flex items-center gap-1.5 px-3 h-10 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                captionsEnabled
                  ? 'bg-sky-600 text-white hover:bg-sky-500'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Captions className="w-4 h-4" aria-hidden="true" />
              <span>Captions</span>
            </button>

            {isYouTube && (
              <a
                href={watchOnYouTubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open lecture directly on YouTube"
                className="inline-flex items-center gap-1.5 px-3 h-10 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <span>YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
              title={isFullscreen ? 'Exit full screen' : 'Full screen'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
