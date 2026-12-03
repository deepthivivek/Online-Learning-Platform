'use client';

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Play,
  Trophy,
} from 'lucide-react';
import { COURSES } from '@/data/courses';
import { CourseCategory } from '@/types/lms';
import { useProgress } from '@/context/ProgressContext';
import { CourseArtwork } from '@/components/CourseArtwork';
import { StepBreadcrumb } from '@/components/StepBreadcrumb';

const CATEGORIES: { name: CourseCategory; color: string }[] = [
  { name: 'Web Development', color: '#0284C7' },
  { name: 'AI & Machine Learning', color: '#4F46E5' },
  { name: 'Data Structures', color: '#059669' },
  { name: 'System Design', color: '#0891B2' },
  { name: 'UI/UX', color: '#D97706' },
];

function CompletionRing({
  percent,
  size = 84,
  strokeWidth = 7,
  color = '#0284C7',
  label,
}: {
  percent: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label: string;
}) {
  const safePercent = Math.max(0, Math.min(100, percent));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safePercent / 100) * circumference;

  return (
    <div
      role="progressbar"
      aria-valuenow={safePercent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`${label}: ${safePercent}% complete`}
      className="flex flex-col items-center text-center gap-2"
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-mono-tabular text-sm font-bold text-slate-900">
          {safePercent}%
        </div>
      </div>
      <span className="text-xs font-medium text-slate-700 leading-tight">{label}</span>
    </div>
  );
}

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
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <StepBreadcrumb
        trail={[
          { label: 'Browse Courses', to: '/' },
          { label: 'My Progress' },
        ]}
      />

      {/* Dashboard Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-sky-700">
            {state.learnerProfile.isSignedIn
              ? `My Learning Progress · ${state.learnerProfile.track}`
              : 'Guest Session · Sign in to save under your own name'}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {state.learnerProfile.isSignedIn
              ? `Welcome back, ${state.learnerProfile.name}`
              : 'Welcome to Kestrel Academy'}
          </h1>
          <p className="text-sm text-slate-600">
            {state.learnerProfile.isSignedIn && state.learnerProfile.email
              ? `Signed in as ${state.learnerProfile.email} · View your active lessons, topic progress, daily study activity, and earned certificates.`
              : 'View your active lessons, topic progress, daily study activity, and earned certificates.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <span>{state.learnerProfile.isSignedIn ? 'Switch Learner' : 'Sign In'}</span>
          </Link>
          <button
            type="button"
            onClick={() => handleDemoCompleteAndView(demoTargetCourse.id)}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Award className="w-4 h-4 text-sky-700" aria-hidden="true" />
            <span>Demo: Unlock Sample Certificate</span>
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Browse Courses</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Continue Learning Row */}
      <section aria-label="Continue learning" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-slate-900">Continue Learning</h2>
          <span className="text-xs font-mono-tabular text-slate-500">
            {continueList.length} active {continueList.length === 1 ? 'course' : 'courses'}
          </span>
        </div>

        {continueList.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
            <p className="text-sm font-medium text-slate-800">
              No courses currently in progress
            </p>
            <p className="text-xs text-slate-500">
              Start any course from the catalog to track video resume timestamps and completion.
            </p>
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-3.5 h-3.5" />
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
                <Link to={`/course/${course.id}`} className="sm:w-44 shrink-0 block">
                  <CourseArtwork
                    gradient={course.coverGradient}
                    accent={course.coverAccent}
                    motif={course.coverMotif}
                    title={course.title}
                    className="h-36 sm:h-full w-full"
                  />
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4 min-w-0">
                  <div className="space-y-1.5">
                    <div className="text-xs text-slate-500">
                      <span className="font-medium text-sky-700">{course.category}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{summary.percent}% complete</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900 truncate">
                      <Link to={`/course/${course.id}`} className="hover:text-sky-700">
                        {course.title}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-600 truncate">
                      Up next: <span className="font-medium">{summary.resumeLessonTitle}</span>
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

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link
                        to={`/learn/${course.id}/${summary.resumeLessonId}`}
                        className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Resume Lesson</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => completeCourseForDemo(course.id)}
                        className="min-h-[36px] px-2 text-xs font-medium text-sky-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Mark Complete (Demo)
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Completion Rings & 35-Day Streak Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Completion Rings */}
        <section
          aria-label="Progress by topic"
          className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Progress by Topic
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Overall completion and progress in each subject area
              </p>
            </div>
            <span className="font-mono-tabular text-xs font-semibold text-slate-600">
              {completedCourses.length}/{COURSES.length} courses finished
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 py-2">
            <CompletionRing
              percent={overallPercent}
              size={92}
              strokeWidth={8}
              color="#0f172a"
              label="Overall Platform"
            />
            {CATEGORIES.map((cat) => (
              <CompletionRing
                key={cat.name}
                percent={getCategoryProgress(cat.name)}
                size={84}
                strokeWidth={7}
                color={cat.color}
                label={cat.name}
              />
            ))}
          </div>
        </section>

        {/* 35-Day Study Streak Calendar */}
        <section
          aria-label="Study streak calendar"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Daily Study Streak (Last 35 Days)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Updates automatically whenever you finish a lesson or quiz
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-amber-700 font-mono-tabular text-sm font-bold shrink-0">
              <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>{streak.currentStreak}d</span>
            </div>
          </div>

          {/* 5x7 Heatmap Grid */}
          <div className="space-y-3">
            <div className="grid grid-cols-7 gap-2" role="grid" aria-label="35 day activity grid">
              {streak.last35Days.map((day) => {
                let cellBg = 'bg-slate-100 border-slate-200';
                if (day.count === 1) cellBg = 'bg-emerald-200 border-emerald-300';
                else if (day.count === 2) cellBg = 'bg-emerald-400 border-emerald-500';
                else if (day.count >= 3) cellBg = 'bg-emerald-600 border-emerald-700';

                return (
                  <div
                    key={day.dateKey}
                    title={`${day.label}: ${day.count} study ${
                      day.count === 1 ? 'activity' : 'activities'
                    }`}
                    aria-label={`${day.label}: ${day.count} activities`}
                    className={`aspect-square rounded-md border transition-colors ${cellBg}`}
                  />
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>5 weeks ago</span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <span className="w-3 h-3 rounded-xs bg-slate-100 border border-slate-200" />
                <span className="w-3 h-3 rounded-xs bg-emerald-200 border border-emerald-300" />
                <span className="w-3 h-3 rounded-xs bg-emerald-400 border border-emerald-500" />
                <span className="w-3 h-3 rounded-xs bg-emerald-600 border border-emerald-700" />
                <span>More</span>
              </div>
              <span>Today</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-center">
            <div>
              <div className="font-mono-tabular text-lg font-bold text-slate-900">
                {streak.currentStreak} days
              </div>
              <div className="text-[11px] text-slate-500">Current Streak</div>
            </div>
            <div>
              <div className="font-mono-tabular text-lg font-bold text-slate-900">
                {streak.longestStreak} days
              </div>
              <div className="text-[11px] text-slate-500">Longest Streak</div>
            </div>
            <div>
              <div className="font-mono-tabular text-lg font-bold text-slate-900">
                {streak.totalActiveDays}
              </div>
              <div className="text-[11px] text-slate-500">Active Days</div>
            </div>
          </div>
        </section>
      </div>

      {/* Earned Certificates & Recent Quiz Attempts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Certificates
            </h2>
            <span className="text-xs font-mono-tabular text-slate-500">
              {completedCourses.length} unlocked
            </span>
          </div>

          {completedCourses.length === 0 ? (
            <div className="py-6 text-center space-y-3 border border-dashed border-slate-200 rounded-lg px-4">
              <p className="text-xs text-slate-600">
                Finish all lessons in any course to unlock its printable landscape certificate.
              </p>
              <button
                type="button"
                onClick={() => handleDemoCompleteAndView(demoTargetCourse.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition-colors cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Unlock Sample Certificate</span>
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {completedCourses.map((c) => (
                <div key={c.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {c.title}
                      </div>
                      <div className="text-xs text-slate-500">{c.instructor.name}</div>
                    </div>
                  </div>
                  <Link
                    to={`/certificate/${c.id}`}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    Print Certificate
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Recent Quiz Attempts
            </h2>
            <span className="text-xs font-mono-tabular text-slate-500">
              {state.quizAttempts.length} total
            </span>
          </div>

          {state.quizAttempts.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500">
              No quiz attempts recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {state.quizAttempts.slice(0, 5).map((attempt) => {
                const course = COURSES.find((c) => c.id === attempt.courseId);
                const quiz = course?.quizzes.find((q) => q.id === attempt.quizId);
                return (
                  <div key={attempt.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {attempt.passed ? (
                        <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
                      ) : (
                        <ClipboardCheck className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-900 truncate">
                          {quiz?.title ?? 'Assessment'}
                        </div>
                        <div className="text-xs text-slate-500 truncate">
                          {course?.title} ·{' '}
                          <span className="font-mono-tabular">
                            {attempt.correctCount}/{attempt.totalCount} correct
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`font-mono-tabular text-xs font-bold ${
                          attempt.passed ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {attempt.scorePercent}%
                      </span>
                      <Link
                        to={`/quiz/${attempt.courseId}/${attempt.quizId}`}
                        className="text-xs font-medium text-sky-700 hover:underline whitespace-nowrap"
                      >
                        Retake
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
