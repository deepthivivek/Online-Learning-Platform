'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { Course } from '@/types/lms';
import { CourseArtwork } from '@/components/CourseArtwork';
import { formatDurationMinutes } from '@/utils/format';

interface CourseOverviewCardProps {
  course: Course;
}

export function CourseOverviewCard({ course }: CourseOverviewCardProps) {
  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <CourseArtwork
        gradient={course.coverGradient}
        accent={course.coverAccent}
        motif={course.coverMotif}
        title={course.title}
        className="aspect-[21/9] w-full"
      />

      <div className="p-6 sm:p-7 space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-sky-700">{course.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-slate-700">{course.level}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 font-mono tabular-nums font-semibold text-slate-800">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
            {course.rating.toFixed(1)}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            {formatDurationMinutes(course.durationMinutes)}
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance leading-[1.2]">
          {course.title}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{course.description}</p>
      </div>
    </section>
  );
}
