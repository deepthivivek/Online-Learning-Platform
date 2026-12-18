'use client';

import React, { useEffect, useRef } from 'react';
import { TranscriptSegment } from '@/types/lms';
import { formatTimecode } from '@/utils/format';

interface LessonTranscriptPanelProps {
  transcript: TranscriptSegment[];
  activeSegmentId: string | null;
  onSeekTo: (seconds: number) => void;
}

export function LessonTranscriptPanel({
  transcript,
  activeSegmentId,
  onSeekTo,
}: LessonTranscriptPanelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeSegmentRef = useRef<HTMLButtonElement>(null);
  const userScrolledUntilRef = useRef<number>(0);
  const isProgrammaticScrollRef = useRef(false);

  useEffect(() => {
    if (!activeSegmentId) return;
    if (Date.now() < userScrolledUntilRef.current) return;

    const container = containerRef.current;
    const activeEl = activeSegmentRef.current;
    if (!container || !activeEl) return;

    const containerRect = container.getBoundingClientRect();
    const elRect = activeEl.getBoundingClientRect();
    const offsetInside = elRect.top - containerRect.top;
    const targetTop = container.scrollTop + offsetInside - container.clientHeight * 0.35;

    isProgrammaticScrollRef.current = true;
    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    });
    window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 350);
  }, [activeSegmentId]);

  if (transcript.length === 0) {
    return (
      <div className="flex-1 p-6 text-center text-xs text-slate-500">
        No transcript lines available for this lesson yet.
      </div>
    );
  }

  return (
    <div
      id="panel-lesson-transcript"
      role="tabpanel"
      aria-labelledby="tab-lesson-transcript"
      ref={containerRef}
      onScroll={() => {
        if (!isProgrammaticScrollRef.current) {
          userScrolledUntilRef.current = Date.now() + 4000;
        }
      }}
      onWheel={() => {
        userScrolledUntilRef.current = Date.now() + 4000;
      }}
      onTouchMove={() => {
        userScrolledUntilRef.current = Date.now() + 4000;
      }}
      className="flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin] p-3 space-y-1.5 max-h-[440px] lg:max-h-none"
      aria-label="Synchronized lesson transcript"
    >
      {transcript.map((seg) => {
        const isActive = seg.id === activeSegmentId;
        return (
          <button
            key={seg.id}
            ref={isActive ? activeSegmentRef : null}
            type="button"
            onClick={() => onSeekTo(seg.startSec)}
            aria-current={isActive ? 'true' : undefined}
            className={`w-full text-left p-2.5 rounded-lg flex items-start gap-2.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
              isActive
                ? 'bg-sky-50 border border-sky-200 text-slate-900'
                : 'hover:bg-slate-50 border border-transparent text-slate-600'
            }`}
          >
            <span
              className={`font-mono tabular-nums text-xs mt-0.5 shrink-0 ${
                isActive ? 'text-sky-700 font-semibold' : 'text-slate-400'
              }`}
            >
              {formatTimecode(seg.startSec)}
            </span>
            <span className={`text-xs leading-relaxed ${isActive ? 'font-medium' : ''}`}>
              {seg.text}
            </span>
          </button>
        );
      })}
    </div>
  );
}
