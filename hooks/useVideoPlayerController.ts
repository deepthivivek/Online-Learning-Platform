'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Lesson } from '@/types/lms';
import { extractYouTubeId } from '@/utils/youtubeIframeApi';
import { findActiveTranscriptSegment } from '@/utils/transcript';
import { useYouTubePlayer } from '@/hooks/useYouTubePlayer';

interface UseVideoPlayerControllerParams {
  lesson: Lesson;
  courseTitle: string;
  initialTimeSec: number;
  onTimeUpdate: (currentTime: number, duration: number) => void;
  onPersistPosition: (currentTime: number) => void;
}

export function useVideoPlayerController({
  lesson,
  courseTitle,
  initialTimeSec,
  onTimeUpdate,
  onPersistPosition,
}: UseVideoPlayerControllerParams) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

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

  const [videoError, setVideoError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(safeInitialTime);
  const [duration, setDuration] = useState(lesson.durationSec || 60);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [volume, setVolume] = useState<number>(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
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
    durationRef.current = duration;
  }, [duration]);

  const {
    ytHostRef,
    usePlainEmbedFallback,
    setUsePlainEmbedFallback,
    plainYoutubeEmbedSrc,
    applyPlaybackRate,
    applyAudioSettings,
    seekYouTube,
    toggleYouTubePlay,
  } = useYouTubePlayer({
    youtubeId,
    courseTitle,
    lessonTitle: lesson.title,
    mountStartSec: safeInitialTime,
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
  });

  useEffect(() => {
    playbackRateRef.current = playbackRate;
    if (isYouTube) {
      applyPlaybackRate(playbackRate);
    } else if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [applyPlaybackRate, isYouTube, playbackRate]);

  useEffect(() => {
    volumeRef.current = volume;
    isMutedRef.current = isMuted;
    if (isYouTube) {
      applyAudioSettings(volume, isMuted);
    } else if (videoRef.current) {
      videoRef.current.volume = isMuted ? 0 : volume;
      videoRef.current.muted = isMuted;
    }
  }, [applyAudioSettings, isMuted, isYouTube, volume]);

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
        seekYouTube(clamped, Boolean(autoPlay));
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
    [isYouTube, lesson.durationSec, seekYouTube]
  );

  const togglePlay = useCallback(() => {
    if (isYouTube) {
      toggleYouTubePlay(currentTimeRef.current, isPlayingRef.current);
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
      if (p && typeof p.catch === 'function') p.catch(() => setVideoError(true));
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
      onPersistPositionRef.current(vid.currentTime);
    }
  }, [isYouTube, toggleYouTubePlay]);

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
        if (target && (target.tagName === 'BUTTON' || target.tagName === 'A')) return;
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowLeft') {
        if (target?.getAttribute('role') === 'slider') return;
        e.preventDefault();
        seekToTime(currentTimeRef.current - 5);
      } else if (e.code === 'ArrowRight') {
        if (target?.getAttribute('role') === 'slider') return;
        e.preventDefault();
        seekToTime(currentTimeRef.current + 5);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [seekToTime, togglePlay]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) await el.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  const handleVideoLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const vid = e.currentTarget;
    const realDur =
      Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : lesson.durationSec;
    setDuration(realDur);
    durationRef.current = realDur;

    if (!hasAppliedInitialSeek && safeInitialTime > 0) {
      const safeResume = Math.min(safeInitialTime, Math.max(0, realDur - 1));
      vid.currentTime = safeResume;
      setCurrentTime(safeResume);
      currentTimeRef.current = safeResume;
      setHasAppliedInitialSeek(true);
    }
  };

  const handleHtmlVideoTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const vid = e.currentTarget;
    const dur = Number.isFinite(vid.duration) && vid.duration > 0 ? vid.duration : duration;
    setCurrentTime(vid.currentTime);
    currentTimeRef.current = vid.currentTime;
    onTimeUpdateRef.current(vid.currentTime, dur);
  };

  const handleHtmlVideoEnded = () => {
    setIsPlaying(false);
    onTimeUpdateRef.current(durationRef.current, durationRef.current);
    onPersistPositionRef.current(durationRef.current);
  };

  const activeCaption = useMemo(
    () => findActiveTranscriptSegment(lesson.transcript, currentTime),
    [lesson.transcript, currentTime]
  );

  const watchOnYouTubeUrl = youtubeId
    ? `https://www.youtube.com/watch?v=${youtubeId}`
    : lesson.videoUrl;

  return {
    containerRef,
    ytHostRef,
    videoRef,
    youtubeId,
    isYouTube,
    usePlainEmbedFallback,
    setUsePlainEmbedFallback,
    plainYoutubeEmbedSrc,
    videoError,
    setVideoError,
    isPlaying,
    currentTime,
    duration,
    playbackRate,
    setPlaybackRate,
    volume,
    setVolume,
    isMuted,
    setIsMuted,
    captionsEnabled,
    setCaptionsEnabled,
    isFullscreen,
    activeCaption,
    watchOnYouTubeUrl,
    seekToTime,
    togglePlay,
    toggleFullscreen,
    handleVideoLoadedMetadata,
    handleHtmlVideoTimeUpdate,
    handleHtmlVideoEnded,
  };
}
