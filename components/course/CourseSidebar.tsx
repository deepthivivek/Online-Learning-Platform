'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Circle, FileText, Play } from 'lucide-react';
import { Course } from '@/types/lms';
import { CourseProgressSummary } from '@/context/ProgressContext';
import { formatDurationMinutes } from '@/utils/format';

interface CourseSidebarProps {
  course: Course;
  progress: CourseProgressSummary;
  savedNotesCount: number;
  allTopicsCompleted: boolean;
  allQuizzesPassed: boolean;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  onCompleteForDemo: (courseId: string) => void;
}

export function CourseSidebar({
  course,
  progress,
  savedNotesCount,
  allTopicsCompleted,
  allQuizzesPassed,
  primaryCtaLabel,
  primaryCtaHref,
  onCompleteForDemo,
}: CourseSidebarProps) {
  return (
    <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
      <section
        aria-label="Course progress and next step"
        className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
      >
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800">Your Progress</span>
            <span className="font-mono tabular-nums font-bold text-slate-900">
              {progress.percent}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progress.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${course.title} progress: ${progress.percent}%`}
            className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
          >
            <div
              className={`h-full rounded-full transition-all ${
                progress.isCompleted ? 'bg-emerald-600' : 'bg-sky-600'
              }`}
              style={{ width: `${progress.percent}%` }}
            />
          </div>

          <div className="pt-2 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                {allTopicsCompleted ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                )}
                <span>Videos</span>
              </span>
              <span className="font-mono tabular-nums font-semibold">
                {progress.completedLessons}/{progress.totalLessons}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                <span>Saved Notes</span>
              </span>
              <span className="font-mono tabular-nums font-semibold">{savedNotesCount}</span>
            </div>

            <div className="flex items-center justify-between text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                {allQuizzesPassed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
                )}
                <span>Quizzes</span>
              </span>
              <span className="font-mono tabular-nums font-semibold">
                {progress.passedQuizzes}/{progress.totalQuizzes} passed
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <Link
            to={primaryCtaHref}
            className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-white text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
              progress.isCompleted
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-slate-900 hover:bg-slate-800'
            }`}
          >
            {progress.isCompleted ? (
              <Award className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{primaryCtaLabel}</span>
          </Link>

          <Link
            to={
              progress.isCompleted
                ? `/learn/${course.id}/${progress.resumeLessonId}`
                : `/certificate/${course.id}`
            }
            className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <span>{progress.isCompleted ? 'Review Lessons' : 'View Certificate Status'}</span>
          </Link>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Course length: {formatDurationMinutes(course.durationMinutes)}</span>
          {!progress.isCompleted && (
            <button
              type="button"
              onClick={() => onCompleteForDemo(course.id)}
              className="text-sky-700 hover:underline font-medium cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              Demo complete
            </button>
          )}
        </div>
      </section>

      <section
        aria-label="Course instructor"
        className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
      >
        <div className="text-xs font-semibold text-slate-500">Instructor</div>
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-full bg-slate-900 text-white font-display font-bold text-base flex items-center justify-center shrink-0">
            {course.instructor.initials}
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-base font-bold text-slate-900 truncate">
              {course.instructor.name}
            </h2>
            <p className="text-xs text-slate-600 truncate">
              {course.instructor.role}, {course.instructor.company}
            </p>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{course.instructor.bio}</p>
      </section>
    </aside>
  );
}
