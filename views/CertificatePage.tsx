'use client';

import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Award, Lock, Printer } from 'lucide-react';
import { getCourseById } from '@/data/courses';
import { useProgress } from '@/context/ProgressContext';
import { StepBreadcrumb } from '@/components/StepBreadcrumb';
import { NotFoundCard } from '@/components/NotFoundCard';
import { generateCertificateId } from '@/utils/format';

export function CertificatePage() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = getCourseById(courseId);
  const [fallbackDateIso] = useState(() => new Date().toISOString());

  const {
    state,
    setLearnerName,
    getCourseProgress,
    completeCourseForDemo,
  } = useProgress();

  if (!course) {
    return (
      <NotFoundCard
        title="Certificate Not Found"
        description="We could not locate a course matching that identifier."
      />
    );
  }

  const progress = getCourseProgress(course.id);
  const recipientName = state.learnerProfile.name || state.learnerName || 'Learner';
  const certificateId = generateCertificateId(course.id, recipientName);
  const completionDate = new Date(progress.completedAt || fallbackDateIso).toLocaleDateString(
    'en-US',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
  );

  const firstLessonId = course.modules[0]?.lessons[0]?.id;
  const firstQuizId = course.quizzes[0]?.id;

  if (!progress.isCompleted) {
    const allTopicsDone =
      progress.totalLessons > 0 && progress.completedLessons >= progress.totalLessons;
    const quizPassed =
      progress.totalQuizzes === 0 || progress.passedQuizzes >= progress.totalQuizzes;

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <StepBreadcrumb
          trail={[
            { label: 'Browse Courses', to: '/' },
            { label: course.title, to: `/course/${course.id}` },
            { label: 'Certificate' },
          ]}
          activeStage={4}
          stageHint="Complete all video topics and pass the course quiz to unlock your printable certificate."
          courseId={course.id}
          firstLessonId={firstLessonId}
          quizId={firstQuizId}
        />

        <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-xl p-8 text-center space-y-5">
          <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-xl font-bold text-slate-900">
              Certificate Locked ({progress.percent}% Topics Completed)
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Finish both course milestones for{' '}
              <strong className="text-slate-900">{course.title}</strong> to unlock your
              personalized certificate:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left text-xs">
            <div
              className={`p-3 rounded-lg border ${
                allTopicsDone
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <div className="font-semibold">1. Video Topics</div>
              <div className="font-mono-tabular mt-0.5">
                {progress.completedLessons} of {progress.totalLessons} completed
              </div>
            </div>
            <div
              className={`p-3 rounded-lg border ${
                quizPassed
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              <div className="font-semibold">2. Course Quiz</div>
              <div className="font-mono-tabular mt-0.5">
                {progress.passedQuizzes} of {progress.totalQuizzes} passed
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            {!allTopicsDone ? (
              <Link
                to={`/learn/${course.id}/${progress.resumeLessonId}`}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
              >
                Watch Next Topic Video
              </Link>
            ) : firstQuizId ? (
              <Link
                to={`/quiz/${course.id}/${firstQuizId}`}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
              >
                Take Course Quiz
              </Link>
            ) : null}
            <button
              type="button"
              onClick={() => completeCourseForDemo(course.id)}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-sky-600 text-sky-700 text-xs font-semibold hover:bg-sky-50 transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Demo: Mark Course Complete &amp; Unlock</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="no-print">
        <StepBreadcrumb
          trail={[
            { label: 'Browse Courses', to: '/' },
            { label: course.title, to: `/course/${course.id}` },
            { label: 'Certificate of Completion' },
          ]}
          activeStage={4}
          stageHint="Update the learner name below if needed, then click Print / Save as PDF."
          courseId={course.id}
          firstLessonId={firstLessonId}
          quizId={firstQuizId}
        />
      </div>

      <div className="no-print bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={`/course/${course.id}`}
            className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Course</span>
          </Link>
          <span className="text-slate-300" aria-hidden="true">|</span>
          <span className="text-xs font-semibold text-emerald-700">Certificate Unlocked</span>
          {state.learnerProfile.isSignedIn && (
            <>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <span className="text-xs text-slate-500">{state.learnerProfile.track}</span>
            </>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
            <label htmlFor="certificate-learner-name" className="whitespace-nowrap">
              Name on Certificate:
            </label>
            <input
              id="certificate-learner-name"
              type="text"
              value={recipientName}
              onChange={(e) => setLearnerName(e.target.value)}
              placeholder="Enter recipient name"
              className="h-10 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600 w-52"
            />
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-5 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      <div className="print-only-container">
        <div className="print-certificate-sheet relative bg-white border border-slate-300 rounded-xl shadow-sm p-6 sm:p-10 aspect-[1.414/1] w-full flex flex-col justify-between overflow-hidden">
          <div className="pointer-events-none absolute inset-4 border-2 border-slate-800" />
          <div className="pointer-events-none absolute inset-6 border border-amber-600/70" />

          <div className="pointer-events-none absolute top-4 left-4 w-7 h-7 border-t-4 border-l-4 border-amber-600" />
          <div className="pointer-events-none absolute top-4 right-4 w-7 h-7 border-t-4 border-r-4 border-amber-600" />
          <div className="pointer-events-none absolute bottom-4 left-4 w-7 h-7 border-b-4 border-l-4 border-amber-600" />
          <div className="pointer-events-none absolute bottom-4 right-4 w-7 h-7 border-b-4 border-r-4 border-amber-600" />

          <div className="relative z-10 pt-6 px-6 sm:px-10 flex items-center justify-between">
            <div className="space-y-1">
              <div className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                Kestrel Academy
              </div>
              <div className="text-xs tracking-widest uppercase text-slate-500">
                Certificate of Completion
              </div>
            </div>

            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-amber-600 bg-amber-50/50 flex flex-col items-center justify-center text-center">
              <Award className="w-7 h-7 text-amber-700" />
              <span className="text-[9px] font-mono-tabular font-bold text-amber-900 tracking-wider mt-0.5">
                VERIFIED
              </span>
            </div>
          </div>

          <div className="relative z-10 px-6 sm:px-12 text-center space-y-4 my-auto py-4">
            <p className="text-xs sm:text-sm text-slate-500 tracking-wide">
              This is to certify that
            </p>
            <div className="font-display text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight border-b border-slate-300 pb-3 max-w-2xl mx-auto">
              {recipientName.trim() || 'Learner'}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
              has successfully completed all curriculum lessons and required assessments for
            </p>
            <div className="space-y-1">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-sky-900">
                {course.title}
              </h2>
              <p className="text-xs text-slate-500">
                {course.category} · {course.level} · {progress.totalLessons} Lessons Completed
              </p>
            </div>
          </div>

          <div className="relative z-10 pb-6 px-6 sm:px-12 grid grid-cols-3 gap-4 items-end text-left">
            <div className="space-y-1">
              <div className="text-xs sm:text-sm font-semibold text-slate-900">
                {completionDate}
              </div>
              <div className="border-t border-slate-300 pt-1 text-[11px] text-slate-500">
                Date of Completion
              </div>
            </div>

            <div className="text-center space-y-1">
              <div className="font-mono-tabular text-xs font-semibold text-slate-800">
                {certificateId}
              </div>
              <div className="border-t border-slate-300 pt-1 text-[11px] text-slate-500">
                Certificate ID
              </div>
            </div>

            <div className="text-right space-y-1">
              <div className="font-display italic text-base sm:text-lg font-semibold text-slate-900">
                {course.instructor.name}
              </div>
              <div className="border-t border-slate-300 pt-1 text-[11px] text-slate-500">
                {course.instructor.role}, {course.instructor.company}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
