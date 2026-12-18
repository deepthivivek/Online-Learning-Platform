'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { Course } from '@/types/lms';
import { CourseProgressSummary } from '@/context/ProgressContext';
import { CourseArtwork } from '@/components/CourseArtwork';

interface ContinueLearningItem {
  course: Course;
  summary: CourseProgressSummary;
}

interface ContinueLearningSectionProps {
  continueList: ContinueLearningItem[];
}

export function ContinueLearningSection({ continueList }: ContinueLearningSectionProps) {
  return (
    <section aria-label="Continue learning" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
          Continue Learning
        </h2>
        <span className="text-xs font-mono tabular-nums text-slate-500">
          {continueList.length} in progress
        </span>
      </div>

      {continueList.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
          <p className="text-sm font-medium text-slate-800">No courses started yet</p>
          <p className="text-xs text-slate-500">
            Pick any course to begin watching lessons and tracking your progress.
          </p>
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <span>Browse Courses</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {continueList.map(({ course, summary }) => (
            <div
              key={course.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col sm:flex-row items-stretch"
            >
              <Link
                to={`/course/${course.id}`}
                className="sm:w-40 shrink-0 block focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <CourseArtwork
                  gradient={course.coverGradient}
                  accent={course.coverAccent}
                  motif={course.coverMotif}
                  title={course.title}
                  className="h-32 sm:h-full w-full"
                />
              </Link>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4 min-w-0">
                <div className="space-y-1">
                  <div className="text-xs text-slate-500">
                    <span className="font-medium text-sky-700">{course.category}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">{summary.percent}% complete</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 truncate">
                    <Link
                      to={`/course/${course.id}`}
                      className="hover:text-sky-700 rounded focus-visible:outline-2 focus-visible:outline-sky-600"
                    >
                      {course.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-slate-600 truncate">
                    Next: <span className="font-medium">{summary.resumeLessonTitle}</span>
                  </p>
                </div>

                <div className="space-y-3">
                  <div
                    role="progressbar"
                    aria-valuenow={summary.percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${course.title} completion: ${summary.percent}%`}
                    className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden"
                  >
                    <div
                      className="h-full bg-sky-600 rounded-full"
                      style={{ width: `${summary.percent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <Link
                      to={`/learn/${course.id}/${summary.resumeLessonId}`}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Continue Lesson</span>
                    </Link>
                    <Link
                      to={`/course/${course.id}`}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 hover:underline whitespace-nowrap rounded focus-visible:outline-2 focus-visible:outline-sky-600"
                    >
                      Syllabus
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
