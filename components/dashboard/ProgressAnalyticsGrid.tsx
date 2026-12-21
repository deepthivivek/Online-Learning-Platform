'use client';

import React from 'react';
import { Flame } from 'lucide-react';
import { COURSES } from '@/data/courses';
import { CourseCategory } from '@/types/lms';
import { StreakStats } from '@/context/ProgressContext';

const CATEGORIES: { name: CourseCategory; barClass: string }[] = [
  { name: 'Web Development', barClass: 'bg-sky-600' },
  { name: 'AI & Machine Learning', barClass: 'bg-indigo-600' },
  { name: 'Data Structures', barClass: 'bg-emerald-600' },
  { name: 'System Design', barClass: 'bg-cyan-600' },
  { name: 'UI/UX', barClass: 'bg-amber-600' },
];

function OverallRing({ percent }: { percent: number }) {
  const safePercent = Math.max(0, Math.min(100, percent));
  const size = 108;
  const strokeWidth = 9;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safePercent / 100) * circumference;

  return (
    <div
      role="progressbar"
      aria-valuenow={safePercent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Overall completion: ${safePercent}%`}
      className="flex flex-col items-center text-center gap-2 shrink-0"
    >
      <div className="relative w-[108px] h-[108px]">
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
            stroke="#0f172a"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-mono tabular-nums text-lg font-bold text-slate-900">
          {safePercent}%
        </div>
      </div>
      <span className="text-xs font-medium text-slate-600">Overall</span>
    </div>
  );
}

interface ProgressAnalyticsGridProps {
  overallPercent: number;
  completedCoursesCount: number;
  getCategoryProgress: (category: CourseCategory) => number;
  streak: StreakStats;
}

export function ProgressAnalyticsGrid({
  overallPercent,
  completedCoursesCount,
  getCategoryProgress,
  streak,
}: ProgressAnalyticsGridProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <section
        aria-label="Progress by subject"
        className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-slate-900">Progress Summary</h2>
          <span className="font-mono tabular-nums text-xs font-semibold text-slate-600">
            {completedCoursesCount}/{COURSES.length} courses completed
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
          <OverallRing percent={overallPercent} />

          <div className="flex-1 w-full space-y-3">
            {CATEGORIES.map((cat) => {
              const pct = getCategoryProgress(cat.name);
              return (
                <div key={cat.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-700">{cat.name}</span>
                    <span className="font-mono tabular-nums font-semibold text-slate-800">
                      {pct}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${cat.name}: ${pct}% complete`}
                    className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${cat.barClass}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-label="Study streak calendar"
        className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">Study Streak</h2>
            <p className="text-xs text-slate-500">Last 35 days</p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-amber-700 font-mono tabular-nums text-sm font-bold shrink-0">
            <Flame className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />
            <span>{streak.currentStreak}d</span>
          </div>
        </div>

        <div className="space-y-2.5">
          <ul className="grid grid-cols-7 gap-2" aria-label="35 day activity calendar">
            {streak.last35Days.map((day) => {
              let cellBg = 'bg-slate-100 border-slate-200';
              if (day.count === 1) cellBg = 'bg-emerald-200 border-emerald-300';
              else if (day.count === 2) cellBg = 'bg-emerald-400 border-emerald-500';
              else if (day.count >= 3) cellBg = 'bg-emerald-600 border-emerald-700';

              return (
                <li
                  key={day.dateKey}
                  title={`${day.label}: ${day.count} study ${
                    day.count === 1 ? 'activity' : 'activities'
                  }`}
                  aria-label={`${day.label}: ${day.count} ${
                    day.count === 1 ? 'activity' : 'activities'
                  }`}
                  className={`aspect-square rounded-md border transition-colors ${cellBg}`}
                />
              );
            })}
          </ul>

          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>5 weeks ago</span>
            <span>Today</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-center">
          <div>
            <div className="font-mono tabular-nums text-base font-bold text-slate-900">
              {streak.longestStreak} days
            </div>
            <div className="text-xs text-slate-500">Best Streak</div>
          </div>
          <div>
            <div className="font-mono tabular-nums text-base font-bold text-slate-900">
              {streak.totalActiveDays}
            </div>
            <div className="text-xs text-slate-500">Active Days</div>
          </div>
        </div>
      </section>
    </div>
  );
}
