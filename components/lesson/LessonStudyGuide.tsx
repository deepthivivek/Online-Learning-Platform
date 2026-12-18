'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CheckCircle2, ChevronDown, ChevronUp, ClipboardCheck, Copy } from 'lucide-react';
import { Lesson } from '@/types/lms';
import { formatTimecode } from '@/utils/format';

type LessonWithModule = Lesson & { moduleId: string; moduleTitle: string };

interface LessonStudyGuideProps {
  courseId: string;
  lesson: Lesson;
  allLessons: LessonWithModule[];
  firstQuizId?: string;
  isLessonCompleted: (courseId: string, lessonId: string) => boolean;
  onAnnounce: (msg: string) => void;
}

export function LessonStudyGuide({
  courseId,
  lesson,
  allLessons,
  firstQuizId,
  isLessonCompleted,
  onAnnounce,
}: LessonStudyGuideProps) {
  const [copiedSnippetIdx, setCopiedSnippetIdx] = useState<number | null>(null);
  const [showAllLessons, setShowAllLessons] = useState(false);
  const copyResetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyResetTimerRef.current) {
        window.clearTimeout(copyResetTimerRef.current);
      }
    };
  }, []);

  const handleCopySnippet = async (code: string, idx: number) => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(code);
      } else {
        const ta = document.createElement('textarea');
        ta.value = code;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedSnippetIdx(idx);
      onAnnounce('Code example copied to clipboard.');
      if (copyResetTimerRef.current) window.clearTimeout(copyResetTimerRef.current);
      copyResetTimerRef.current = window.setTimeout(() => setCopiedSnippetIdx(null), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5 min-w-0">
      <div className="space-y-1.5">
        <h2 className="font-display text-base font-bold text-slate-900">Lesson Summary</h2>
        <p className="text-sm text-slate-600 leading-relaxed">{lesson.summary}</p>
      </div>

      {lesson.objectives.length > 0 && (
        <div className="pt-4 border-t border-slate-100 space-y-2">
          <h3 className="text-xs font-semibold text-slate-800">What You&apos;ll Learn</h3>
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-4 leading-relaxed">
            {lesson.objectives.map((obj, idx) => (
              <li key={idx}>{obj}</li>
            ))}
          </ul>
        </div>
      )}

      {lesson.conceptNotes.length > 0 && (
        <div className="pt-4 border-t border-slate-100 space-y-4">
          <h3 className="text-xs font-semibold text-slate-800">Key Concepts &amp; Code</h3>
          <div className="space-y-4">
            {lesson.conceptNotes.map((concept, idx) => (
              <div key={idx} className="space-y-2 min-w-0">
                <h4 className="text-sm font-semibold text-slate-900">{concept.heading}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{concept.body}</p>
                {concept.codeSnippet && (
                  <div className="rounded-lg overflow-hidden border border-slate-800 bg-slate-900 min-w-0 max-w-full">
                    <div className="flex items-center justify-between px-3.5 py-2 bg-slate-950/70 border-b border-slate-800">
                      <span className="text-[11px] font-mono tabular-nums text-slate-400">
                        Example
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopySnippet(concept.codeSnippet!, idx)}
                        aria-label="Copy code snippet"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-400"
                      >
                        {copiedSnippetIdx === idx ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-300">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-300" />
                            <span>Copy</span>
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
            ))}
          </div>
        </div>
      )}

      {lesson.keyTakeaways.length > 0 && (
        <div className="pt-4 border-t border-slate-100 space-y-2">
          <h3 className="text-xs font-semibold text-slate-800">Key Takeaways</h3>
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-4 leading-relaxed">
            {lesson.keyTakeaways.slice(0, 4).map((takeaway, idx) => (
              <li key={idx}>{takeaway}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="pt-4 border-t border-slate-100 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowAllLessons((prev) => !prev)}
            aria-expanded={showAllLessons}
            aria-controls="lesson-quick-switcher"
            className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-semibold text-slate-700 hover:text-slate-900 cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <span>All Course Lessons ({allLessons.length})</span>
            {showAllLessons ? (
              <ChevronUp className="w-4 h-4 text-slate-400" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" aria-hidden="true" />
            )}
          </button>

          {firstQuizId && (
            <Link
              to={`/quiz/${courseId}/${firstQuizId}`}
              className="text-xs font-semibold text-sky-700 hover:underline inline-flex items-center gap-1 rounded focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Take Course Quiz</span>
            </Link>
          )}
        </div>

        {showAllLessons && (
          <div id="lesson-quick-switcher" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {allLessons.map((item, idx) => {
              const isCurrent = item.id === lesson.id;
              const itemDone = isLessonCompleted(courseId, item.id);
              return (
                <Link
                  key={item.id}
                  to={`/learn/${courseId}/${item.id}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`px-3 py-2.5 rounded-lg border text-xs flex items-center justify-between gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                    isCurrent
                      ? 'bg-sky-50 border-sky-200 text-sky-900 font-semibold'
                      : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">
                    {idx + 1}. {item.title}
                  </span>
                  {itemDone ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  ) : (
                    <span className="font-mono tabular-nums text-slate-400 shrink-0">
                      {formatTimecode(item.durationSec)}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
