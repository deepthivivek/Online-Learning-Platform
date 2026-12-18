'use client';

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COURSES } from '@/data/courses';
import { useProgress } from '@/context/ProgressContext';
import { StepBreadcrumb } from '@/components/StepBreadcrumb';
import { ContinueLearningSection } from '@/components/dashboard/ContinueLearningSection';
import { ProgressAnalyticsGrid } from '@/components/dashboard/ProgressAnalyticsGrid';
import { CertificatesAndQuizzesGrid } from '@/components/dashboard/CertificatesAndQuizzesGrid';

export function DashboardPage() {
  const navigate = useNavigate();
  const {
    state,
    getContinueLearningCourses,
    getCourseProgress,
    getCategoryProgress,
    getOverallProgress,
    getStreakStats,
    completeCourseForDemo,
  } = useProgress();

  const continueList = getContinueLearningCourses();
  const overallPercent = getOverallProgress();
  const streak = getStreakStats();

  const completedCourses = COURSES.filter((c) => getCourseProgress(c.id).isCompleted);
  const demoTargetCourse = continueList[0]?.course ?? COURSES[0];

  const handleDemoCompleteAndView = (courseId: string) => {
    completeCourseForDemo(courseId);
    navigate(`/certificate/${courseId}`);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      <StepBreadcrumb
        trail={[
          { label: 'Courses', to: '/' },
          { label: 'My Progress' },
        ]}
      />

      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1">
          <p className="text-xs font-medium text-sky-700">
            {state.learnerProfile.isSignedIn
              ? state.learnerProfile.track
              : 'Guest Session · Progress saved locally'}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {state.learnerProfile.isSignedIn
              ? `Welcome back, ${state.learnerProfile.name}`
              : 'My Learning Progress'}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            <span>{state.learnerProfile.isSignedIn ? 'Switch Learner' : 'Sign In'}</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            <span>Browse Courses</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <ContinueLearningSection continueList={continueList} />

      <ProgressAnalyticsGrid
        overallPercent={overallPercent}
        completedCoursesCount={completedCourses.length}
        getCategoryProgress={getCategoryProgress}
        streak={streak}
      />

      <CertificatesAndQuizzesGrid
        completedCourses={completedCourses}
        quizAttempts={state.quizAttempts}
        demoTargetCourseId={demoTargetCourse.id}
        onUnlockSampleCertificate={handleDemoCompleteAndView}
      />
    </div>
  );
}
