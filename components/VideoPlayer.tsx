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
    elementId: string,
    options: {
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onPlaybackRateChange?: (event: { data: number }) => void;
        onError?: () => void;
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrubberRef = useRef<HTMLDivElement>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const pendingSeekRef = useRef<{ seconds: number; autoPlay: boolean } | null>(null);

  const youtubeId = useMemo(() => extractYouTubeId(lesson.videoUrl), [lesson.videoUrl]);
  const isYouTube = Boolean(youtubeId);

  const safeInitialTime = useMemo(
    () =>
      Number.isFinite(initialTimeSec) && initialTimeSec > 0
        ? Math.floor(Math.min(initialTimeSec, Math.max(0, (lesson.durationSec || 60) - 1)))
        : 0,
    [initialTimeSec, lesson.durationSec]
  );

  // Capture initial start time once per lesson mount so live progress doesn't reload the iframe src.
  const mountStartSecRef = useRef(safeInitialTime);
  const iframeId = useMemo(
    () => `kestrel-yt-${lesson.id.replace(/[^a-zA-Z0-9_-]/g, '_')}`,
    [lesson.id]
  );

  const youtubeEmbedSrc = useMemo(() => {
    if (!youtubeId) return '';
    const params = new URLSearchParams({
      enablejsapi: '1',
      rel: '0',
      modestbranding: '1',
      playsinline: '1',
      cc_load_policy: '1',
    });
    if (mountStartSecRef.current > 0) {
      params.set('start', String(mountStartSecRef.current));
    }
    if (typeof window !== 'undefined' && window.location.origin.startsWith('http')) {
      params.set('origin', window.location.origin);
    }
    return `https://www.youtube.com/embed/${youtubeId}?${params.toString()}`;
  }, [youtubeId]);

  const [videoError, setVideoError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(safeInitialTime);
  const [duration, setDuration] = useState(lesson.durationSec || 60);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [volume, setVolume] = useState<number>(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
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

  // Attach YouTube IFrame Player API to the mounted iframe
  useEffect(() => {
    if (!isYouTube) return;

    let cancelled = false;
    ytReadyRef.current = false;
    ytPlayerRef.current = null;

    const cleanupApiListener = loadYouTubeIframeApi(() => {
      if (cancelled) return;
      const win = window as WindowWithYT;
      const YT = win.YT;
      if (!YT?.Player) return;

      const iframeEl = document.getElementById(iframeId);
      if (!iframeEl) return;

      try {
        const player = new YT.Player(iframeId, {
          events: {
            onReady: (event) => {
              if (cancelled) return;
              ytPlayerRef.current = event.target;
              ytReadyRef.current = true;

              try {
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
                    onPersistPosition(t);
                  }
                } catch {
                  onPersistPosition(currentTimeRef.current);
                }
              } else if (event.data === ENDED) {
                setIsPlaying(false);
                const endDur = durationRef.current;
                setCurrentTime(endDur);
                currentTimeRef.current = endDur;
                onTimeUpdate(endDur, endDur);
                onPersistPosition(endDur);
              }
            },
            onPlaybackRateChange: (event) => {
              if (!cancelled && Number.isFinite(event.data)) {
                setPlaybackRate(event.data);
              }
            },
            onError: () => {
              if (!cancelled) {
                setVideoError(true);
              }
            },
          },
        });
        ytPlayerRef.current = player;
      } catch {
        // Native iframe remains functional even if YT wrapper throws
      }
    });

    return () => {
      cancelled = true;
      cleanupApiListener();
      if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === 'function') {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore destroy errors on fast route switches
        }
      }
      ytPlayerRef.current = null;
      ytReadyRef.current = false;
    };
  }, [iframeId, isYouTube, onPersistPosition, onTimeUpdate]);

  // Poll YouTube player currentTime while playing to drive synced transcript & captions
  useEffect(() => {
    if (!isYouTube || !isPlaying) return;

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
          onTimeUpdate(t, effectiveDur);
        }
      } catch {
        // Ignore polling errors
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, [isPlaying, isYouTube, onTimeUpdate]);

  // Persist resume timestamp every 2s while playing and on unmount
  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      onPersistPosition(currentTimeRef.current);
    }, 2000);
    return () => window.clearInterval(interval);
  }, [isPlaying, onPersistPosition]);

  useEffect(() => {
    return () => {
      onPersistPosition(currentTimeRef.current);
    };
  }, [lesson.id, onPersistPosition]);

  const seekToTime = useCallback(
    (seconds: number, autoPlay?: boolean) => {
      const maxDur = durationRef.current > 0 ? durationRef.current : lesson.durationSec || 60;
      const clamped = Math.max(0, Math.min(seconds, maxDur));
      setCurrentTime(clamped);
      currentTimeRef.current = clamped;
      onTimeUpdate(clamped, maxDur);
      onPersistPosition(clamped);

      if (isYouTube) {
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
    [isYouTube, lesson.durationSec, onPersistPosition, onTimeUpdate]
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
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          if (isPlayingRef.current) {
            ytPlayerRef.current.pauseVideo();
            setIsPlaying(false);
            onPersistPosition(currentTimeRef.current);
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
      onPersistPosition(vid.currentTime);
    }
  }, [isYouTube, onPersistPosition]);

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
                Video stream unavailable in embedded preview
              </p>
              <p className="text-xs text-slate-400">
                Open the lecture directly on YouTube or retry loading the embedded player.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setVideoError(false)}
                className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white cursor-pointer"
              >
                Retry Embed
              </button>
              <a
                href={watchOnYouTubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs font-medium text-white"
              >
                <span>Open Lecture Video</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ) : isYouTube ? (
          <iframe
            id={iframeId}
            src={youtubeEmbedSrc}
            title={`${courseTitle} — ${lesson.title}`}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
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
                onTimeUpdate(vid.currentTime, dur);
              }}
              onEnded={() => {
                setIsPlaying(false);
                onTimeUpdate(durationRef.current, durationRef.current);
                onPersistPosition(durationRef.current);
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
            className="absolute bottom-3 left-1/2 -translate-x-1/2 max-w-[90%] px-4 py-1.5 rounded-lg bg-slate-950/90 text-white text-xs sm:text-sm font-medium text-center leading-snug pointer-events-none border border-white/10 shadow-md"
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
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') seekToTime(currentTime - 5);
            if (e.key === 'ArrowRight') seekToTime(currentTime + 5);
          }}
          className="relative h-5 flex items-center cursor-pointer group/scrub"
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
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg hover:bg-slate-800 text-white transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => seekToTime(currentTime - 10)}
              aria-label="Skip back 10 seconds"
              title="Back 10s"
              className="inline-flex items-center gap-1 px-2 h-9 rounded-lg hover:bg-slate-800 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>10s</span>
            </button>

            <button
              type="button"
              onClick={() => seekToTime(currentTime + 10)}
              aria-label="Skip forward 10 seconds"
              title="Forward 10s"
              className="inline-flex items-center gap-1 px-2 h-9 rounded-lg hover:bg-slate-800 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>10s</span>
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
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer"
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
                aria-label="Volume"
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
              className="h-8 px-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono-tabular text-slate-100 hover:bg-slate-700 transition-colors cursor-pointer"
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
              aria-label={captionsEnabled ? 'Disable closed captions' : 'Enable closed captions'}
              className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                captionsEnabled
                  ? 'bg-sky-600 text-white hover:bg-sky-500'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Captions className="w-3.5 h-3.5" />
              <span>CC</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
