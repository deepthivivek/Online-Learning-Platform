'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, Copy, Play, Trash2 } from 'lucide-react';
import { Lesson, TimestampedNote } from '@/types/lms';
import { formatTimecode } from '@/utils/format';
import { copyTextSafely } from '@/utils/transcript';

export interface CoursePersonalNoteItem extends TimestampedNote {
  lessonTitle: string;
}

export interface CourseLessonWithModule extends Lesson {
  moduleTitle: string;
}

interface CourseNotesPanelProps {
  courseId: string;
  firstLessonId?: string;
  allLessons: CourseLessonWithModule[];
  personalNotes: CoursePersonalNoteItem[];
  isLessonCompleted: (courseId: string, lessonId: string) => boolean;
  onDeleteNote: (noteId: string) => void;
}

export function CourseNotesPanel({
  courseId,
  firstLessonId,
  allLessons,
  personalNotes,
  isLessonCompleted,
  onDeleteNote,
}: CourseNotesPanelProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [liveNotice, setLiveNotice] = useState('');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopySnippet = async (code: string, key: string) => {
    const ok = await copyTextSafely(code);
    if (!ok) {
      setLiveNotice('Could not copy code automatically.');
      return;
    }
    setCopiedKey(key);
    setLiveNotice('Code example copied to clipboard.');
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <section
      id="panel-course-notes"
      role="tabpanel"
      aria-labelledby="tab-course-notes"
      className="space-y-6"
    >
      <div role="status" aria-live="polite" className="sr-only">
        {liveNotice}
      </div>
      <div>
        <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
          Study Notes &amp; Saved Timestamps
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Your personal video bookmarks and topic study guides in one place.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold text-slate-900">
            Your Saved Timestamped Notes ({personalNotes.length})
          </h3>
          {firstLessonId && (
            <Link
              to={`/learn/${courseId}/${firstLessonId}`}
              className="text-xs font-semibold text-sky-700 hover:underline whitespace-nowrap rounded focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              Add notes in video player
            </Link>
          )}
        </div>

        {personalNotes.length === 0 ? (
          <div className="p-6 rounded-lg bg-slate-50 border border-slate-200 text-center space-y-2">
            <p className="text-sm font-medium text-slate-700">
              No personal notes saved for this course yet
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Open any video topic in Part 1 and enter a note below the player to bookmark exact
              timestamps here.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {personalNotes.map((note) => (
              <div
                key={note.id}
                className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <Link
                      to={`/learn/${courseId}/${note.lessonId}?t=${Math.floor(note.timestampSec)}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-sky-100 text-sky-800 hover:bg-sky-200 font-mono tabular-nums font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-sky-600"
                    >
                      <Play className="w-3 h-3" aria-hidden="true" />
                      <span>Jump to {formatTimecode(note.timestampSec)}</span>
                    </Link>
                    <span className="font-medium text-slate-700 truncate">{note.lessonTitle}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{note.text}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onDeleteNote(note.id)}
                  aria-label="Delete saved note"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-700 hover:bg-white shrink-0 cursor-pointer self-end sm:self-start focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <h3 className="font-display text-base font-bold text-slate-900">
          Topic Study Guides &amp; Code Reference ({allLessons.length} topics)
        </h3>

        {allLessons.map((lesson, idx) => {
          const completed = isLessonCompleted(courseId, lesson.id);
          return (
            <article
              key={lesson.id}
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 min-w-0"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="space-y-0.5 min-w-0">
                  <div className="text-xs font-medium text-sky-700">
                    Topic {idx + 1} · {lesson.moduleTitle}
                  </div>
                  <h4 className="font-display text-base font-bold text-slate-900">
                    {lesson.title}
                  </h4>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {completed && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Completed</span>
                    </span>
                  )}
                  <Link
                    to={`/learn/${courseId}/${lesson.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline whitespace-nowrap rounded focus-visible:outline-2 focus-visible:outline-sky-600"
                  >
                    <span>Watch Video</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {lesson.conceptNotes.map((concept, cIdx) => {
                const snippetKey = `${lesson.id}-${cIdx}`;
                return (
                  <div key={snippetKey} className="space-y-2 min-w-0">
                    <h5 className="text-sm font-semibold text-slate-900">{concept.heading}</h5>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {concept.body}
                    </p>
                    {concept.codeSnippet && (
                      <div className="rounded-lg overflow-hidden border border-slate-800 bg-slate-900 min-w-0 max-w-full">
                        <div className="flex items-center justify-between px-3.5 py-2 bg-slate-950/70 border-b border-slate-800">
                          <span className="text-[11px] font-mono tabular-nums text-slate-400">
                            Code Reference
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopySnippet(concept.codeSnippet!, snippetKey)}
                            aria-label={`Copy code example for ${concept.heading}`}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
                          >
                            {copiedKey === snippetKey ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-300">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-slate-300" />
                                <span>Copy Code</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-3.5 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed">
                          <code>{concept.codeSnippet}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                );
              })}

              {lesson.keyTakeaways.length > 0 && (
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <div className="text-xs font-semibold text-slate-800">Key Takeaways</div>
                  <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4 leading-relaxed">
                    {lesson.keyTakeaways.map((tk, tIdx) => (
                      <li key={tIdx}>{tk}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
