'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export type LearningStage = 1 | 2 | 3 | 4;

interface StepBreadcrumbProps {
  trail: BreadcrumbItem[];
  activeStage?: LearningStage;
  stageHint?: string;
  courseId?: string;
  firstLessonId?: string;
  quizId?: string;
}

const LEARNING_STAGES: { step: LearningStage; label: string }[] = [
  { step: 1, label: 'Course' },
  { step: 2, label: 'Watch & Notes' },
  { step: 3, label: 'Quiz' },
  { step: 4, label: 'Certificate' },
];

export function StepBreadcrumb({
  trail,
  activeStage,
  courseId,
  firstLessonId,
  quizId,
}: StepBreadcrumbProps) {
  const getStageHref = (step: LearningStage): string | undefined => {
    if (!courseId) return undefined;
    switch (step) {
      case 1:
        return `/course/${courseId}`;
      case 2:
        return firstLessonId ? `/learn/${courseId}/${firstLessonId}` : `/course/${courseId}`;
      case 3:
        return quizId ? `/quiz/${courseId}/${quizId}` : `/course/${courseId}`;
      case 4:
        return `/certificate/${courseId}`;
      default:
        return undefined;
    }
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 py-1">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm min-w-0">
        <ol className="flex flex-wrap items-center gap-1 min-w-0">
          {trail.map((item, idx) => {
            const isLast = idx === trail.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1 min-w-0">
                {idx > 0 && (
                  <ChevronRight
                    className="w-3.5 h-3.5 text-slate-400 shrink-0"
                    aria-hidden="true"
                  />
                )}
                {item.to && !isLast ? (
                  <Link
                    to={item.to}
                    className="inline-flex items-center min-h-[36px] px-1.5 py-1 rounded text-slate-600 hover:text-slate-900 hover:underline transition-colors font-medium truncate max-w-[200px] sm:max-w-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className="inline-flex items-center min-h-[36px] px-1.5 py-1 font-semibold text-slate-900 truncate max-w-[240px] sm:max-w-md"
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {activeStage && (
        <ol
          aria-label="Course learning steps"
          className="flex flex-wrap items-center gap-1.5 text-xs shrink-0"
        >
          {LEARNING_STAGES.map((stage, idx) => {
            const isCurrent = stage.step === activeStage;
            const isDone = stage.step < activeStage;
            const href = getStageHref(stage.step);

            const inner = (
              <span
                className={`inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-md transition-colors whitespace-nowrap ${
                  isCurrent
                    ? 'bg-sky-50 text-sky-900 font-semibold border border-sky-200'
                    : isDone
                      ? 'text-emerald-800 hover:bg-emerald-50 font-medium'
                      : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full text-[10px] font-mono tabular-nums font-bold inline-flex items-center justify-center shrink-0 ${
                    isCurrent
                      ? 'bg-sky-700 text-white'
                      : isDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 text-slate-700'
                  }`}
                  aria-hidden="true"
                >
                  {isDone ? <Check className="w-2.5 h-2.5" /> : stage.step}
                </span>
                <span>{stage.label}</span>
              </span>
            );

            return (
              <li
                key={stage.step}
                aria-current={isCurrent ? 'step' : undefined}
                className="inline-flex items-center gap-1.5"
              >
                {idx > 0 && (
                  <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
                    /
                  </span>
                )}
                {href && !isCurrent ? (
                  <Link
                    to={href}
                    className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                  >
                    {inner}
                  </Link>
                ) : (
                  inner
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
