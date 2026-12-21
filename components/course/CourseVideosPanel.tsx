'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Play,
} from 'lucide-react';
import { Course } from '@/types/lms';
import { CourseProgressSummary } from '@/context/ProgressContext';
import { formatTimecode } from '@/utils/format';

interface CourseVideosPanelProps {
  course: Course;
  progress: CourseProgressSummary;
  expandedModules: Record<string, boolean>;
  allExpanded: boolean;
  isLessonCompleted: (courseId: string, lessonId: string) => boolean;
  onToggleLessonComplete: (courseId: string, lessonId: string) => void;
  onToggleModule: (moduleId: string) => void;
  onToggleAllModules: () => void;
}

export function CourseVideosPanel({
  course,
  progress,
  expandedModules,
  allExpanded,
  isLessonCompleted,
  onToggleLessonComplete,
  onToggleModule,
  onToggleAllModules,
}: CourseVideosPanelProps) {
  return (
    <section
      id="panel-course-videos"
      role="tabpanel"
      aria-labelledby="tab-course-videos"
      className="space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            Topics &amp; Video Lessons
          </h2>
          <p className="text-xs font-mono tabular-nums text-slate-500 mt-0.5">
            {course.modules.length} modules · {progress.completedLessons} of {progress.totalLessons}{' '}
            completed
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleAllModules}
          className="min-h-[36px] px-2.5 text-xs font-semibold text-sky-700 hover:underline cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-sky-600"
        >
          {allExpanded ? 'Collapse All' : 'Expand All'}
        </button>
      </div>

      <div className="space-y-3">
        {course.modules.map((mod) => {
          const isOpen = expandedModules[mod.id] ?? true;
          const modCompletedCount = mod.lessons.filter((l) =>
            isLessonCompleted(course.id, l.id)
          ).length;

          return (
            <div
              key={mod.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => onToggleModule(mod.id)}
                aria-expanded={isOpen}
                aria-controls={`module-panel-${mod.id}`}
                className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-600"
              >
                <div className="space-y-0.5 min-w-0">
                  <h3 className="font-display text-base font-semibold text-slate-900">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {mod.description} ·{' '}
                    <span className="font-mono tabular-nums font-medium text-slate-700">
                      {modCompletedCount}/{mod.lessons.length} done
                    </span>
                  </p>
                </div>
                <span className="text-slate-400 shrink-0" aria-hidden="true">
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </span>
              </button>

              {isOpen && (
                <div
                  id={`module-panel-${mod.id}`}
                  className="border-t border-slate-100 divide-y divide-slate-100"
                >
                  {mod.lessons.map((lesson) => {
                    const completed = isLessonCompleted(course.id, lesson.id);
                    return (
                      <div
                        key={lesson.id}
                        className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                      >
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={() => onToggleLessonComplete(course.id, lesson.id)}
                            aria-pressed={completed}
                            aria-label={
                              completed
                                ? `Mark ${lesson.title} incomplete`
                                : `Mark ${lesson.title} complete`
                            }
                            title={completed ? 'Completed' : 'Mark complete'}
                            className="mt-0.5 w-8 h-8 -ml-1.5 rounded-lg flex items-center justify-center hover:bg-slate-100 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                          >
                            {completed ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            ) : (
                              <Circle className="w-5 h-5 text-slate-300 hover:text-sky-600" />
                            )}
                          </button>

                          <div className="min-w-0 flex-1">
                            <Link
                              to={`/learn/${course.id}/${lesson.id}`}
                              className="text-sm font-semibold text-slate-900 hover:text-sky-700 transition-colors block rounded focus-visible:outline-2 focus-visible:outline-sky-600"
                            >
                              {lesson.title}
                            </Link>
                            <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                              {lesson.summary}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-3 pl-9 sm:pl-0 shrink-0">
                          <span className="inline-flex items-center gap-1 text-xs font-mono tabular-nums text-slate-500">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            {formatTimecode(lesson.durationSec)}
                          </span>
                          <Link
                            to={`/learn/${course.id}/${lesson.id}`}
                            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                          >
                            <Play className="w-3 h-3" aria-hidden="true" />
                            <span>{completed ? 'Rewatch' : 'Watch'}</span>
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
