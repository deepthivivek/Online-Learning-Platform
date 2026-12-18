'use client';

import React, { forwardRef, useImperativeHandle } from 'react';
import { AlertCircle, ExternalLink, Play } from 'lucide-react';
import { Lesson } from '@/types/lms';
import { useVideoPlayerController } from '@/hooks/useVideoPlayerController';
import { VideoControlsBar } from '@/components/video/VideoControlsBar';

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

export const VideoPlayer = forwardRef<VideoPlayerHandle, VideoPlayerProps>(function VideoPlayer(
  { lesson, courseTitle, initialTimeSec, onTimeUpdate, onPersistPosition },
  ref
) {
  const ctrl = useVideoPlayerController({
    lesson,
    courseTitle,
    initialTimeSec,
    onTimeUpdate,
    onPersistPosition,
  });

  useImperativeHandle(
    ref,
    () => ({
      seekTo: (seconds: number, autoPlay = true) => {
        ctrl.seekToTime(seconds, autoPlay);
      },
    }),
    [ctrl]
  );

  return (
    <div
      ref={ctrl.containerRef}
      className={`relative bg-slate-950 rounded-xl overflow-hidden border border-slate-800 select-none group ${
        ctrl.isFullscreen
          ? 'fixed inset-0 z-50 rounded-none border-none flex flex-col justify-center'
          : ''
      }`}
    >
      <div className="relative w-full aspect-video bg-black flex items-center justify-center">
        {ctrl.videoError ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-950 text-slate-200 space-y-3">
            <AlertCircle className="w-8 h-8 text-amber-400" aria-hidden="true" />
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
                  ctrl.setVideoError(false);
                  ctrl.setUsePlainEmbedFallback(true);
                }}
                className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                Try Direct Embed
              </button>
              <a
                href={ctrl.watchOnYouTubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs font-medium text-white focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <span>Open Lecture on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : ctrl.isYouTube ? (
          ctrl.usePlainEmbedFallback ? (
            <iframe
              key={ctrl.plainYoutubeEmbedSrc}
              src={ctrl.plainYoutubeEmbedSrc}
              title={`${courseTitle} — ${lesson.title}`}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div ref={ctrl.ytHostRef} className="w-full h-full" />
          )
        ) : (
          <div className="w-full h-full relative cursor-pointer" onClick={ctrl.togglePlay}>
            <video
              ref={ctrl.videoRef}
              src={lesson.videoUrl}
              controls={false}
              playsInline
              preload="metadata"
              className="w-full h-full object-contain bg-black"
              onLoadedMetadata={ctrl.handleVideoLoadedMetadata}
              onTimeUpdate={ctrl.handleHtmlVideoTimeUpdate}
              onEnded={ctrl.handleHtmlVideoEnded}
              onError={() => ctrl.setVideoError(true)}
            />

            {!ctrl.isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30 transition-opacity">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    ctrl.togglePlay();
                  }}
                  aria-label="Play lesson video"
                  className="w-16 h-16 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
                >
                  <Play className="w-7 h-7 fill-slate-900 ml-0.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}

        {!ctrl.videoError && ctrl.captionsEnabled && ctrl.activeCaption && (
          <div
            className="absolute bottom-14 left-1/2 -translate-x-1/2 max-w-[90%] px-4 py-1.5 rounded-lg bg-slate-950/90 text-white text-xs sm:text-sm font-medium text-center leading-snug pointer-events-none border border-white/10 shadow-md"
            role="region"
            aria-live="polite"
            aria-label="Closed captions"
          >
            {ctrl.activeCaption.text}
          </div>
        )}
      </div>

      <VideoControlsBar
        isPlaying={ctrl.isPlaying}
        currentTime={ctrl.currentTime}
        duration={ctrl.duration}
        playbackRate={ctrl.playbackRate}
        volume={ctrl.volume}
        isMuted={ctrl.isMuted}
        captionsEnabled={ctrl.captionsEnabled}
        isFullscreen={ctrl.isFullscreen}
        isYouTube={ctrl.isYouTube}
        watchOnYouTubeUrl={ctrl.watchOnYouTubeUrl}
        onTogglePlay={ctrl.togglePlay}
        onSeekTo={(sec) => ctrl.seekToTime(sec)}
        onPlaybackRateChange={ctrl.setPlaybackRate}
        onVolumeChange={(val) => {
          ctrl.setVolume(val);
          if (val > 0 && ctrl.isMuted) ctrl.setIsMuted(false);
        }}
        onToggleMute={() => ctrl.setIsMuted((m) => !m)}
        onToggleCaptions={() => ctrl.setCaptionsEnabled((prev) => !prev)}
        onToggleFullscreen={ctrl.toggleFullscreen}
      />
    </div>
  );
});
