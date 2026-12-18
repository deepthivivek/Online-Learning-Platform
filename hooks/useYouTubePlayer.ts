'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  loadYouTubeIframeApi,
  WindowWithYT,
  YTPlayerInstance,
} from '@/utils/youtubeIframeApi';

interface UseYouTubePlayerParams {
  youtubeId: string | null;
  courseTitle: string;
  lessonTitle: string;
  mountStartSec: number;
  isPlaying: boolean;
  playbackRateRef: React.MutableRefObject<number>;
  volumeRef: React.MutableRefObject<number>;
  isMutedRef: React.MutableRefObject<boolean>;
  currentTimeRef: React.MutableRefObject<number>;
  durationRef: React.MutableRefObject<number>;
  onTimeUpdateRef: React.MutableRefObject<(time: number, dur: number) => void>;
  onPersistPositionRef: React.MutableRefObject<(time: number) => void>;
  setDuration: (dur: number) => void;
  setCurrentTime: (sec: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setPlaybackRate: (rate: number) => void;
  setVideoError: (err: boolean) => void;
  videoError: boolean;
}

export function useYouTubePlayer({
  youtubeId,
  courseTitle,
  lessonTitle,
  mountStartSec,
  isPlaying,
  playbackRateRef,
  volumeRef,
  isMutedRef,
  currentTimeRef,
  durationRef,
  onTimeUpdateRef,
  onPersistPositionRef,
  setDuration,
  setCurrentTime,
  setIsPlaying,
  setPlaybackRate,
  setVideoError,
  videoError,
}: UseYouTubePlayerParams) {
  const ytHostRef = useRef<HTMLDivElement>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const pendingSeekRef = useRef<{ seconds: number; autoPlay: boolean } | null>(null);
  const mountStartSecRef = useRef(mountStartSec);

  const [usePlainEmbedFallback, setUsePlainEmbedFallback] = useState(false);
  const [fallbackSeekSec, setFallbackSeekSec] = useState(mountStartSec);
  const [fallbackAutoPlay, setFallbackAutoPlay] = useState(false);

  const isYouTube = Boolean(youtubeId);

  const plainYoutubeEmbedSrc = useMemo(() => {
    if (!youtubeId) return '';
    const params = new URLSearchParams({ rel: '0', modestbranding: '1', playsinline: '1' });
    if (fallbackSeekSec > 0) params.set('start', String(Math.floor(fallbackSeekSec)));
    if (fallbackAutoPlay) params.set('autoplay', '1');
    return `https://www.youtube.com/embed/${youtubeId}?${params.toString()}`;
  }, [youtubeId, fallbackSeekSec, fallbackAutoPlay]);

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

    const apiTimeout = window.setTimeout(() => {
      if (!cancelled && !ytReadyRef.current) setUsePlainEmbedFallback(true);
    }, 3000);

    const cleanupApiListener = loadYouTubeIframeApi(() => {
      if (cancelled) return;
      const YT = (window as WindowWithYT).YT;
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
                  iframeNode.setAttribute('title', `${courseTitle} — ${lessonTitle}`);
                  iframeNode.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
                  iframeNode.setAttribute(
                    'allow',
                    'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                  );
                  iframeNode.setAttribute('allowfullscreen', 'true');
                  iframeNode.className = 'w-full h-full border-0';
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
                  if (autoPlay) event.target.playVideo();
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
  }, [
    courseTitle,
    currentTimeRef,
    durationRef,
    isMutedRef,
    isYouTube,
    lessonTitle,
    onPersistPositionRef,
    onTimeUpdateRef,
    playbackRateRef,
    setCurrentTime,
    setDuration,
    setIsPlaying,
    setPlaybackRate,
    setVideoError,
    usePlainEmbedFallback,
    videoError,
    volumeRef,
    youtubeId,
  ]);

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
  }, [
    currentTimeRef,
    durationRef,
    isPlaying,
    isYouTube,
    onTimeUpdateRef,
    setCurrentTime,
    setDuration,
    usePlainEmbedFallback,
  ]);

  const applyPlaybackRate = useCallback((rate: number) => {
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.setPlaybackRate(rate);
      } catch {
        // Ignore unsupported rate errors
      }
    }
  }, []);

  const applyAudioSettings = useCallback((vol: number, muted: boolean) => {
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        if (muted || vol === 0) {
          ytPlayerRef.current.mute();
        } else {
          ytPlayerRef.current.unMute();
          ytPlayerRef.current.setVolume(Math.round(vol * 100));
        }
      } catch {
        // Ignore player state errors
      }
    }
  }, []);

  const seekYouTube = useCallback(
    (seconds: number, autoPlay: boolean) => {
      if (usePlainEmbedFallback) {
        setFallbackSeekSec(Math.floor(seconds));
        setFallbackAutoPlay(autoPlay);
        return;
      }
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          ytPlayerRef.current.seekTo(seconds, true);
          if (autoPlay) {
            ytPlayerRef.current.playVideo();
            setIsPlaying(true);
          }
        } catch {
          pendingSeekRef.current = { seconds, autoPlay };
        }
      } else {
        pendingSeekRef.current = { seconds, autoPlay };
      }
    },
    [setIsPlaying, usePlainEmbedFallback]
  );

  const toggleYouTubePlay = useCallback(
    (currentSec: number, currentlyPlaying: boolean) => {
      if (usePlainEmbedFallback) {
        setFallbackAutoPlay((prev) => !prev);
        return;
      }
      if (ytPlayerRef.current && ytReadyRef.current) {
        try {
          if (currentlyPlaying) {
            ytPlayerRef.current.pauseVideo();
            setIsPlaying(false);
            onPersistPositionRef.current(currentSec);
          } else {
            ytPlayerRef.current.playVideo();
            setIsPlaying(true);
          }
        } catch {
          // Ignore transient YT errors
        }
      } else {
        pendingSeekRef.current = {
          seconds: currentSec,
          autoPlay: !currentlyPlaying,
        };
      }
    },
    [onPersistPositionRef, setIsPlaying, usePlainEmbedFallback]
  );

  return {
    ytHostRef,
    usePlainEmbedFallback,
    setUsePlainEmbedFallback,
    plainYoutubeEmbedSrc,
    applyPlaybackRate,
    applyAudioSettings,
    seekYouTube,
    toggleYouTubePlay,
  };
}
