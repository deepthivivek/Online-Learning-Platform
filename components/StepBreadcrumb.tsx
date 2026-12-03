'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Check,
  ChevronRight,
  ClipboardCheck,
  PlayCircle,
} from 'lucide-react';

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

const LEARNING_STAGES: {
  step: LearningStage;
  title: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    step: 1,
    title: 'Pick a Course',
    shortDesc: 'Review syllabus',
    icon: BookOpen,
  },
  {
    step: 2,
    title: 'Watch & Take Notes',
    shortDesc: 'Video + transcript',
    icon: PlayCircle,
  },
  {
    step: 3,
    title: 'Pass the Quiz',
    shortDesc: 'Check understanding',
    icon: ClipboardCheck,
  },
  {
    step: 4,
    title: 'Earn Certificate',
    shortDesc: 'Save or print',
    icon: Award,
  },
];

export function StepBreadcrumb({
  trail,
  activeStage,
  stageHint,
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
    <div className="bg-white border border-slate-200 rounded-xl px-4 py-3.5 sm:px-5 space-y-3">
      {/* Trail Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm">
        <ol className="flex flex-wrap items-center gap-1">
          {trail.map((item, idx) => {
            const isLast = idx === trail.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1 min-w-0">
                {idx > 0 && (
                  <ChevronRight
                    className="w-4 h-4 text-slate-400 shrink-0"
                    aria-hidden="true"
                  />
                )}
                {item.to && !isLast ? (
                  <Link
                    to={item.to}
                    className="inline-flex items-center min-h-[36px] px-2 py-1 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors font-medium truncate max-w-[220px] sm:max-w-xs"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className="inline-flex items-center min-h-[36px] px-2 py-1 font-semibold text-slate-900 truncate max-w-[260px] sm:max-w-md"
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Optional 4-Stage Learning Flow Indicator */}
      {activeStage && (
        <div className="pt-2.5 border-t border-slate-100 space-y-2.5">
          <ol
            aria-label="4-step learning journey"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2"
          >
            {LEARNING_STAGES.map((stage) => {
              const Icon = stage.icon;
              const isCurrent = stage.step === activeStage;
              const isDone = stage.step < activeStage;
              const href = getStageHref(stage.step);

              const content = (
                <div
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg border text-left transition-colors min-h-[44px] ${
                    isCurrent
                      ? 'bg-sky-50 border-sky-300 text-slate-900'
                      : isDone
                        ? 'bg-emerald-50/60 border-emerald-200 text-slate-800 hover:bg-emerald-50'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100/80'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-mono-tabular font-bold flex items-center justify-center shrink-0 ${
                      isCurrent
                        ? 'bg-sky-700 text-white'
                        : isDone
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white border border-slate-300 text-slate-600'
                    }`}
                    aria-hidden="true"
                  >
                    {isDone ? <Check className="w-3.5 h-3.5" /> : stage.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold truncate flex items-center gap-1.5">
                      <Icon className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                      <span className="truncate">{stage.title}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {isCurrent
                        ? 'Current step'
                        : isDone
                          ? 'Previous step'
                          : stage.shortDesc}
                    </div>
                  </div>
                </div>
              );

              return (
                <li
                  key={stage.step}
                  aria-current={isCurrent ? 'step' : undefined}
                  className="min-w-0"
                >
                  {href && !isCurrent ? (
                    <Link to={href} className="block rounded-lg">
                      {content}
                    </Link>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          </ol>

          {stageHint && (
            <p className="text-xs text-slate-600 px-0.5">{stageHint}</p>
          )}
        </div>
      )}
    </div>
  );
}
