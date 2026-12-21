'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookmarkPlus, Check } from 'lucide-react';
import { TranscriptSegment } from '@/types/lms';
import { formatTimecode } from '@/utils/format';
import {
  copyTextSafely,
  downloadTextFile,
  filterTranscriptSegments,
  formatTranscriptPlainText,
  formatTranscriptWebVtt,
  slugifyFilename,
} from '@/utils/transcript';
import { TranscriptToolbar } from '@/components/lesson/TranscriptToolbar';

interface LessonTranscriptPanelProps {
  lessonTitle: string;
  transcript: TranscriptSegment[];
  activeSegmentId: string | null;
  onSeekTo: (seconds: number) => void;
  onSaveToNotes?: (segment: TranscriptSegment) => void;
  onAnnounce?: (message: string) => void;
}

function renderHighlightedText(text: string, query: string): React.ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return text;

  const lowerText = text.toLowerCase();
  const lowerQuery = trimmed.toLowerCase();
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  let matchIdx = lowerText.indexOf(lowerQuery, cursor);
  let keyCounter = 0;

  while (matchIdx !== -1) {
    if (matchIdx > cursor) parts.push(text.slice(cursor, matchIdx));
    parts.push(
      <mark
        key={`hl-${keyCounter++}`}
        className="bg-amber-200/85 text-slate-900 rounded-xs px-0.5"
      >
        {text.slice(matchIdx, matchIdx + trimmed.length)}
      </mark>
    );
    cursor = matchIdx + trimmed.length;
    matchIdx = lowerText.indexOf(lowerQuery, cursor);
  }

  if (cursor < text.length) parts.push(text.slice(cursor));
  return parts;
}

export function LessonTranscriptPanel({
  lessonTitle,
  transcript,
  activeSegmentId,
  onSeekTo,
  onSaveToNotes,
  onAnnounce,
}: LessonTranscriptPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [autoFollow, setAutoFollow] = useState(true);
  const [isUserScrolledAway, setIsUserScrolledAway] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [savedSegmentId, setSavedSegmentId] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement>(null);
  const segmentRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const isProgrammaticScrollRef = useRef(false);
  const userScrolledUntilRef = useRef(0);
  const scrollTimerRef = useRef<number | undefined>(undefined);
  const copyTimerRef = useRef<number | undefined>(undefined);
  const savedTimerRef = useRef<number | undefined>(undefined);

  const filteredSegments = useMemo(
    () => filterTranscriptSegments(transcript, searchQuery),
    [transcript, searchQuery]
  );

  const activeIndex = useMemo(
    () => (activeSegmentId ? transcript.findIndex((seg) => seg.id === activeSegmentId) : -1),
    [transcript, activeSegmentId]
  );

  const scrollActiveIntoView = useCallback(
    (behavior: ScrollBehavior = 'smooth') => {
      if (!activeSegmentId) return;
      const container = listRef.current;
      const activeEl = segmentRefs.current.get(activeSegmentId);
      if (!container || !activeEl) return;

      const containerRect = container.getBoundingClientRect();
      const elRect = activeEl.getBoundingClientRect();
      const offsetInside = elRect.top - containerRect.top;
      const targetTop = container.scrollTop + offsetInside - container.clientHeight * 0.35;

      isProgrammaticScrollRef.current = true;
      container.scrollTo({
        top: Math.max(0, targetTop),
        behavior,
      });
      if (scrollTimerRef.current !== undefined) window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 350);
    },
    [activeSegmentId]
  );

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== undefined) window.clearTimeout(scrollTimerRef.current);
      if (copyTimerRef.current !== undefined) window.clearTimeout(copyTimerRef.current);
      if (savedTimerRef.current !== undefined) window.clearTimeout(savedTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!autoFollow || !activeSegmentId || searchQuery.trim()) return;
    if (Date.now() < userScrolledUntilRef.current) return;
    scrollActiveIntoView('smooth');
  }, [activeSegmentId, autoFollow, searchQuery, scrollActiveIntoView]);

  const handleCopyTranscript = async () => {
    const plain = formatTranscriptPlainText(lessonTitle, transcript);
    const ok = await copyTextSafely(plain);
    setCopyStatus(ok ? 'copied' : 'error');
    onAnnounce?.(
      ok
        ? 'Transcript copied to clipboard.'
        : 'Could not copy automatically. Use Download instead.'
    );
    if (copyTimerRef.current !== undefined) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyStatus('idle'), 2200);
  };

  const handleDownload = (format: 'txt' | 'vtt') => {
    const baseName = slugifyFilename(lessonTitle);
    if (format === 'vtt') {
      downloadTextFile(`${baseName}.vtt`, formatTranscriptWebVtt(transcript), 'text/vtt;charset=utf-8');
      onAnnounce?.('Downloaded transcript as WebVTT subtitles.');
    } else {
      downloadTextFile(
        `${baseName}.txt`,
        formatTranscriptPlainText(lessonTitle, transcript),
        'text/plain;charset=utf-8'
      );
      onAnnounce?.('Downloaded transcript as plain text.');
    }
  };

  const handleSyncToCurrent = () => {
    userScrolledUntilRef.current = 0;
    setIsUserScrolledAway(false);
    setAutoFollow(true);
    if (searchQuery.trim()) setSearchQuery('');
    window.requestAnimationFrame(() => scrollActiveIntoView('smooth'));
    onAnnounce?.('Synced transcript to current playback position.');
  };

  const handleToggleAutoFollow = () => {
    const next = !autoFollow;
    setAutoFollow(next);
    if (next) {
      userScrolledUntilRef.current = 0;
      setIsUserScrolledAway(false);
      scrollActiveIntoView('smooth');
    }
    onAnnounce?.(next ? 'Auto-scroll enabled.' : 'Auto-scroll paused.');
  };

  const handleSegmentClick = (seg: TranscriptSegment) => {
    userScrolledUntilRef.current = 0;
    setIsUserScrolledAway(false);
    onSeekTo(seg.startSec);
    onAnnounce?.(`Jumped video to ${formatTimecode(seg.startSec)}.`);
  };

  const handleSaveSegmentNote = (seg: TranscriptSegment) => {
    if (!onSaveToNotes) return;
    onSaveToNotes(seg);
    setSavedSegmentId(seg.id);
    if (savedTimerRef.current !== undefined) window.clearTimeout(savedTimerRef.current);
    savedTimerRef.current = window.setTimeout(() => setSavedSegmentId(null), 1800);
  };

  const handleRowKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (filteredSegments.length === 0) return;
    let targetIdx: number | null = null;
    if (e.key === 'ArrowDown') targetIdx = Math.min(filteredSegments.length - 1, idx + 1);
    else if (e.key === 'ArrowUp') targetIdx = Math.max(0, idx - 1);
    else if (e.key === 'Home') targetIdx = 0;
    else if (e.key === 'End') targetIdx = filteredSegments.length - 1;

    if (targetIdx !== null && targetIdx !== idx) {
      e.preventDefault();
      const targetSeg = filteredSegments[targetIdx];
      if (targetSeg) segmentRefs.current.get(targetSeg.id)?.focus();
    }
  };

  if (transcript.length === 0) {
    return (
      <div
        id="panel-lesson-transcript"
        role="tabpanel"
        aria-labelledby="tab-lesson-transcript"
        className="flex-1 p-6 text-center text-xs text-slate-500"
      >
        No transcript lines available for this lesson yet.
      </div>
    );
  }

  const isSearching = searchQuery.trim().length > 0;
  const showSyncButton =
    Boolean(activeSegmentId) && (isUserScrolledAway || !autoFollow || isSearching);

  return (
    <div
      id="panel-lesson-transcript"
      role="tabpanel"
      aria-labelledby="tab-lesson-transcript"
      className="flex-1 min-h-0 flex flex-col"
    >
      <TranscriptToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalCount={transcript.length}
        filteredCount={filteredSegments.length}
        activeIndex={activeIndex}
        autoFollow={autoFollow}
        showSyncButton={showSyncButton}
        copyStatus={copyStatus}
        onSyncToCurrent={handleSyncToCurrent}
        onToggleAutoFollow={handleToggleAutoFollow}
        onCopy={handleCopyTranscript}
        onDownload={handleDownload}
      />

      <div
        ref={listRef}
        onScroll={() => {
          if (!isProgrammaticScrollRef.current) {
            userScrolledUntilRef.current = Date.now() + 4000;
            setIsUserScrolledAway(true);
          }
        }}
        onWheel={() => {
          userScrolledUntilRef.current = Date.now() + 4000;
          setIsUserScrolledAway(true);
        }}
        onTouchMove={() => {
          userScrolledUntilRef.current = Date.now() + 4000;
          setIsUserScrolledAway(true);
        }}
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain [scrollbar-width:thin] p-2.5 max-h-[440px] lg:max-h-none"
        aria-label="Synchronized lesson transcript"
      >
        {filteredSegments.length === 0 ? (
          <div className="py-10 px-4 text-center space-y-2.5">
            <p className="text-xs font-medium text-slate-700">
              No transcript lines match &ldquo;{searchQuery.trim()}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <ul className="space-y-1">
            {filteredSegments.map((seg, idx) => {
              const isActive = seg.id === activeSegmentId;
              const isJustSaved = savedSegmentId === seg.id;
              return (
                <li
                  key={seg.id}
                  className={`group/line rounded-lg flex items-start gap-1 border-l-2 transition-colors ${
                    isActive
                      ? 'bg-sky-50 border-sky-600 text-slate-900'
                      : 'border-transparent hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <button
                    ref={(el) => {
                      if (el) segmentRefs.current.set(seg.id, el);
                      else segmentRefs.current.delete(seg.id);
                    }}
                    type="button"
                    onClick={() => handleSegmentClick(seg)}
                    onKeyDown={(e) => handleRowKeyDown(e, idx)}
                    aria-current={isActive ? 'true' : undefined}
                    className="flex-1 min-w-0 text-left p-2.5 rounded-lg flex items-start gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                  >
                    <span
                      className={`font-mono tabular-nums text-xs mt-0.5 shrink-0 ${
                        isActive ? 'text-sky-700 font-semibold' : 'text-slate-400'
                      }`}
                    >
                      {formatTimecode(seg.startSec)}
                    </span>
                    <span className={`text-xs leading-relaxed ${isActive ? 'font-medium' : ''}`}>
                      {renderHighlightedText(seg.text, searchQuery)}
                    </span>
                  </button>

                  {onSaveToNotes && (
                    <button
                      type="button"
                      onClick={() => handleSaveSegmentNote(seg)}
                      aria-label={`Save line at ${formatTimecode(seg.startSec)} to notes`}
                      title="Save line to notes"
                      className={`mt-1.5 mr-1 w-8 h-8 rounded-md flex items-center justify-center shrink-0 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 focus-visible:opacity-100 ${
                        isJustSaved
                          ? 'text-emerald-600 bg-emerald-50 opacity-100'
                          : 'text-slate-400 hover:text-sky-700 hover:bg-white sm:opacity-0 sm:group-hover/line:opacity-100 sm:group-focus-within/line:opacity-100'
                      }`}
                    >
                      {isJustSaved ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <BookmarkPlus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
