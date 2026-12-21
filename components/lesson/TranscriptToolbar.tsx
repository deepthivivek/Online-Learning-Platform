'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  LocateFixed,
  Search,
  X,
} from 'lucide-react';

interface TranscriptToolbarProps {
  searchQuery: string;
  onSearchChange: (next: string) => void;
  totalCount: number;
  filteredCount: number;
  activeIndex: number;
  autoFollow: boolean;
  showSyncButton: boolean;
  copyStatus: 'idle' | 'copied' | 'error';
  onSyncToCurrent: () => void;
  onToggleAutoFollow: () => void;
  onCopy: () => void;
  onDownload: (format: 'txt' | 'vtt') => void;
}

export function TranscriptToolbar({
  searchQuery,
  onSearchChange,
  totalCount,
  filteredCount,
  activeIndex,
  autoFollow,
  showSyncButton,
  copyStatus,
  onSyncToCurrent,
  onToggleAutoFollow,
  onCopy,
  onDownload,
}: TranscriptToolbarProps) {
  const [exportOpen, setExportOpen] = useState(false);
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const exportTriggerRef = useRef<HTMLButtonElement>(null);
  const exportItemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!exportOpen) return;
    window.requestAnimationFrame(() => exportItemRefs.current[0]?.focus());
    const handleOutside = (e: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setExportOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExportOpen(false);
        exportTriggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [exportOpen]);

  const handleMenuItemKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const items = exportItemRefs.current.filter((el): el is HTMLButtonElement => el !== null);
    if (items.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(idx + 1) % items.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  const isSearching = searchQuery.trim().length > 0;

  return (
    <div className="p-2.5 border-b border-slate-100 bg-white space-y-2 shrink-0">
      <div className="relative">
        <Search
          className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && searchQuery) {
              e.stopPropagation();
              onSearchChange('');
            }
          }}
          placeholder="Search transcript or time (e.g. 05:00)"
          aria-label="Search lesson transcript"
          className="w-full h-9 pl-8 pr-8 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear transcript search"
            className="w-7 h-7 rounded absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
        <span className="font-mono tabular-nums">
          {isSearching
            ? `${filteredCount} of ${totalCount} lines`
            : activeIndex >= 0
              ? `Line ${activeIndex + 1} of ${totalCount}`
              : `${totalCount} lines`}
        </span>

        <div className="flex items-center gap-1">
          {showSyncButton && (
            <button
              type="button"
              onClick={onSyncToCurrent}
              aria-label="Jump to current playback line"
              className="inline-flex items-center gap-1 h-7 px-2 rounded-md bg-sky-50 border border-sky-200 text-sky-700 hover:bg-sky-100 font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <LocateFixed className="w-3 h-3" aria-hidden="true" />
              <span>Sync</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleAutoFollow}
            aria-pressed={autoFollow}
            title={autoFollow ? 'Pause auto-scroll' : 'Enable auto-scroll'}
            className={`h-7 px-2 rounded-md border font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
              autoFollow
                ? 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
            }`}
          >
            {autoFollow ? 'Auto-scroll' : 'Paused'}
          </button>

          <button
            type="button"
            onClick={onCopy}
            aria-label="Copy full transcript"
            title="Copy full transcript"
            className="inline-flex items-center gap-1 h-7 px-2 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            {copyStatus === 'copied' ? (
              <>
                <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-slate-500" aria-hidden="true" />
                <span className="sr-only sm:not-sr-only">
                  {copyStatus === 'error' ? 'Failed' : 'Copy'}
                </span>
              </>
            )}
          </button>

          <div ref={exportMenuRef} className="relative">
            <button
              ref={exportTriggerRef}
              type="button"
              onClick={() => setExportOpen((prev) => !prev)}
              aria-expanded={exportOpen}
              aria-haspopup="menu"
              aria-controls="transcript-export-menu"
              aria-label="Download transcript"
              title="Download transcript"
              className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {exportOpen && (
              <div
                id="transcript-export-menu"
                role="menu"
                aria-label="Transcript export formats"
                className="absolute right-0 mt-1.5 w-44 max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-lg shadow-lg p-1 z-30"
              >
                <button
                  ref={(el) => {
                    exportItemRefs.current[0] = el;
                  }}
                  type="button"
                  role="menuitem"
                  onKeyDown={(e) => handleMenuItemKeyDown(e, 0)}
                  onClick={() => {
                    onDownload('txt');
                    setExportOpen(false);
                    exportTriggerRef.current?.focus();
                  }}
                  className="w-full text-left px-2.5 py-2 rounded-md text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  Download as .txt
                </button>
                <button
                  ref={(el) => {
                    exportItemRefs.current[1] = el;
                  }}
                  type="button"
                  role="menuitem"
                  onKeyDown={(e) => handleMenuItemKeyDown(e, 1)}
                  onClick={() => {
                    onDownload('vtt');
                    setExportOpen(false);
                    exportTriggerRef.current?.focus();
                  }}
                  className="w-full text-left px-2.5 py-2 rounded-md text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  Download as .vtt
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
