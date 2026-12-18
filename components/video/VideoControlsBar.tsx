'use client';

import React, { useRef, useState } from 'react';
import {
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
import { formatTimecode } from '@/utils/format';

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5, 2] as const;

interface VideoControlsBarProps {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playbackRate: number;
  volume: number;
  isMuted: boolean;
  captionsEnabled: boolean;
  isFullscreen: boolean;
  isYouTube: boolean;
  watchOnYouTubeUrl: string;
  onTogglePlay: () => void;
  onSeekTo: (seconds: number) => void;
  onPlaybackRateChange: (rate: number) => void;
  onVolumeChange: (volume: number) => void;
  onToggleMute: () => void;
  onToggleCaptions: () => void;
  onToggleFullscreen: () => void;
}

export function VideoControlsBar({
  isPlaying,
  currentTime,
  duration,
  playbackRate,
  volume,
  isMuted,
  captionsEnabled,
  isFullscreen,
  isYouTube,
  watchOnYouTubeUrl,
  onTogglePlay,
  onSeekTo,
  onPlaybackRateChange,
  onVolumeChange,
  onToggleMute,
  onToggleCaptions,
  onToggleFullscreen,
}: VideoControlsBarProps) {
  const scrubberRef = useRef<HTMLDivElement>(null);
  const [hoverScrub, setHoverScrub] = useState<{ xPct: number; timeSec: number } | null>(null);

  const progressPct =
    duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const handleScrubberClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = scrubberRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    onSeekTo(ratio * duration);
  };

  const handleScrubberMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = scrubberRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setHoverScrub({
      // Clamp horizontal tooltip inside track bounds so timestamps never clip on 375px or desktop
      xPct: Math.min(90, Math.max(10, ratio * 100)),
      timeSec: ratio * duration,
    });
  };

  return (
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
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            e.stopPropagation();
            onSeekTo(currentTime - 5);
          }
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            e.stopPropagation();
            onSeekTo(currentTime + 5);
          }
        }}
        className="relative h-6 flex items-center cursor-pointer group/scrub rounded focus-visible:outline-2 focus-visible:outline-sky-400"
      >
        {hoverScrub && (
          <div
            style={{ left: `${hoverScrub.xPct}%` }}
            className="absolute -top-8 -translate-x-1/2 px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-xs font-mono tabular-nums text-white pointer-events-none whitespace-nowrap shadow"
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
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            title={isPlaying ? 'Pause' : 'Play'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-800 text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => onSeekTo(currentTime - 10)}
            aria-label="Skip back 10 seconds"
            title="Back 10 seconds"
            className="inline-flex items-center gap-1 px-2 h-10 rounded-lg hover:bg-slate-800 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>-10s</span>
          </button>

          <button
            type="button"
            onClick={() => onSeekTo(currentTime + 10)}
            aria-label="Skip forward 10 seconds"
            title="Forward 10 seconds"
            className="inline-flex items-center gap-1 px-2 h-10 rounded-lg hover:bg-slate-800 text-xs font-medium text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>+10s</span>
          </button>

          <span className="ml-1 text-xs font-mono tabular-nums text-slate-300 whitespace-nowrap shrink-0">
            {formatTimecode(currentTime)} <span className="text-slate-500">/</span>{' '}
            {formatTimecode(duration)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:flex items-center gap-1.5 mr-1">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted || volume === 0 ? 'Unmute audio' : 'Mute audio'}
              title={isMuted || volume === 0 ? 'Unmute' : 'Mute'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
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
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              aria-label="Audio volume"
              className="w-16 accent-sky-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
            />
          </div>

          <label className="sr-only" htmlFor="playback-speed-select">
            Playback speed
          </label>
          <select
            id="playback-speed-select"
            value={playbackRate}
            onChange={(e) => onPlaybackRateChange(Number(e.target.value))}
            aria-label="Playback speed"
            title="Playback speed"
            className="h-10 max-w-full px-2.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono tabular-nums text-slate-100 hover:bg-slate-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            {SPEED_OPTIONS.map((rate) => (
              <option key={rate} value={rate}>
                {rate}x
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onToggleCaptions}
            aria-pressed={captionsEnabled}
            aria-label={captionsEnabled ? 'Turn off captions' : 'Turn on captions'}
            className={`inline-flex items-center gap-1.5 px-3 h-10 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400 ${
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
              className="inline-flex items-center gap-1.5 px-3 h-10 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              <span>YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
            title={isFullscreen ? 'Exit full screen' : 'Full screen'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-800 text-slate-200 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
