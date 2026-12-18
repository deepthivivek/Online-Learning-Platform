'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Star } from 'lucide-react';
import { Course } from '@/types/lms';
import { CourseProgressSummary } from '@/context/ProgressContext';
import { CourseArtwork } from '@/components/CourseArtwork';
import { formatDurationMinutes } from '@/utils/format';

export function CourseCardSkeleton() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden animate-pulse flex flex-col">
      <div className="aspect-[16/9] bg-slate-200" />
      <div className="p-5 space-y-3 flex-1">
        <div className="h-3 w-36 bg-slate-200 rounded" />
        <div className="h-5 w-4/5 bg-slate-200 rounded" />
        <div className="h-4 w-full bg-slate-100 rounded" />
        <div className="pt-3 mt-auto border-t border-slate-100 flex items-center justify-between">
          <div className="h-3 w-24 bg-slate-200 rounded" />
          <div className="h-3 w-16 bg-slate-200 rounded" />
        </div>
      </div>
    </div>
  );
}

interface CourseCardProps {
  course: Course;
  progress: CourseProgressSummary;
}

export function CourseCard({ course, progress }: CourseCardProps) {
  const totalLessons = progress.totalLessons;
  const actionLabel = progress.isCompleted
    ? 'View Certificate'
    : progress.completedLessons > 0
      ? 'Continue'
      : 'Start Learning';

  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-slate-300 transition-colors">
      <Link
        to={`/course/${course.id}`}
        className="block group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        <CourseArtwork
          gradient={course.coverGradient}
          accent={course.coverAccent}
          motif={course.coverMotif}
          title={course.title}
          className="aspect-[16/9] w-full group-hover:opacity-95 transition-opacity"
        />
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
            <div className="truncate">
              <span className="font-semibold text-sky-700">{course.category}</span>
              <span className="mx-1.5 text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-600">{course.level}</span>
            </div>
            <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-700 font-semibold shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              {course.rating.toFixed(1)}
            </span>
          </div>

          <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
            <Link
              to={`/course/${course.id}`}
              className="hover:text-sky-700 transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              {course.title}
            </Link>
          </h2>

          <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{course.subtitle}</p>
        </div>

        <div className="space-y-3 pt-3 border-t border-slate-100 mt-auto">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>{formatDurationMinutes(course.durationMinutes)}</span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span>{totalLessons} lessons</span>
              </span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums font-medium text-slate-700">
                {progress.isCompleted && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                )}
                {progress.isCompleted
                  ? 'Completed'
                  : `${progress.completedLessons}/${totalLessons} done`}
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={progress.percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${course.title} completion: ${progress.percent}%`}
              className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden"
            >
              <div
                className={`h-full rounded-full transition-all ${
                  progress.isCompleted
                    ? 'bg-emerald-600'
                    : progress.percent > 0
                      ? 'bg-sky-600'
                      : 'bg-slate-200'
                }`}
                style={{ width: `${progress.percent}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-0.5 text-xs">
            <span className="text-slate-600 font-medium truncate">{course.instructor.name}</span>

            <Link
              to={progress.isCompleted ? `/certificate/${course.id}` : `/course/${course.id}`}
              className="min-h-[36px] text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0 inline-flex items-center gap-1 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
