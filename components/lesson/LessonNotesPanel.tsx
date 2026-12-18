'use client';

import React, { useState } from 'react';
import { Check, Edit3, Trash2, X } from 'lucide-react';
import { TimestampedNote } from '@/types/lms';
import { formatTimecode } from '@/utils/format';

interface LessonNotesPanelProps {
  notes: TimestampedNote[];
  onSeekTo: (seconds: number) => void;
  onUpdateNote: (noteId: string, text: string) => void;
  onDeleteNote: (noteId: string) => void;
}

export function LessonNotesPanel({
  notes,
  onSeekTo,
  onUpdateNote,
  onDeleteNote,
}: LessonNotesPanelProps) {
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');

  const handleSaveEdit = (noteId: string) => {
    if (!editingText.trim()) return;
    onUpdateNote(noteId, editingText);
    setEditingNoteId(null);
    setEditingText('');
  };

  return (
    <div
      id="panel-lesson-notes"
      role="tabpanel"
      aria-labelledby="tab-lesson-notes"
      className="flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin] p-3 space-y-3 max-h-[440px] lg:max-h-none"
    >
      {notes.length === 0 ? (
        <div className="py-12 px-4 text-center space-y-2">
          <p className="text-sm font-medium text-slate-700">No notes for this lesson yet</p>
          <p className="text-xs text-slate-500">
            Use the note input below the video to bookmark key timestamps as you watch.
          </p>
        </div>
      ) : (
        notes.map((note) => {
          const isEditing = editingNoteId === note.id;
          return (
            <div
              key={note.id}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSeekTo(note.timestampSec)}
                  aria-label={`Jump video to ${formatTimecode(note.timestampSec)}`}
                  className="inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded bg-sky-100 text-sky-800 hover:bg-sky-200 text-xs font-mono tabular-nums font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                  title="Jump video to this moment"
                >
                  <span>Jump to {formatTimecode(note.timestampSec)}</span>
                </button>

                {!isEditing && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingNoteId(note.id);
                        setEditingText(note.text);
                      }}
                      aria-label="Edit note"
                      className="w-9 h-9 rounded flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteNote(note.id)}
                      aria-label="Delete note"
                      className="w-9 h-9 rounded flex items-center justify-center text-slate-500 hover:text-rose-700 hover:bg-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {isEditing ? (
                <div className="space-y-2">
                  <textarea
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    rows={3}
                    aria-label="Edit note text"
                    className="w-full p-2 rounded-md border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600"
                  />
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingNoteId(null);
                        setEditingText('');
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-200 bg-white text-xs text-slate-600 hover:bg-slate-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                    >
                      <X className="w-3 h-3" />
                      <span>Cancel</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveEdit(note.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                    >
                      <Check className="w-3 h-3" />
                      <span>Save</span>
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-700 leading-relaxed">{note.text}</p>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}
