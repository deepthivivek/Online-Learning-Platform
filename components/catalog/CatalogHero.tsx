'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HelpCircle } from 'lucide-react';
import { CURRICULUM_STATS } from '@/data/courses';
import { LearnerProfile } from '@/types/lms';

interface CatalogHeroProps {
  profile: LearnerProfile;
  overallProgress: number;
  guideExpanded: boolean;
  onBrowseCourses: () => void;
  onToggleGuide: () => void;
}

export function CatalogHero({
  profile,
  overallProgress,
  guideExpanded,
  onBrowseCourses,
  onToggleGuide,
}: CatalogHeroProps) {
  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-medium text-sky-700">
          {profile.isSignedIn
            ? `${profile.name} · ${profile.track}`
            : `${CURRICULUM_STATS.totalCourses} Career Courses · Free Self-Paced Access`}
        </p>
        <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance leading-[1.15]">
          Learn software engineering, data science &amp; AI step by step
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Pick any course below to watch curated video lessons, take timestamped notes, pass quizzes,
          and earn a printable certificate.
        </p>
        <p className="text-xs text-slate-500 font-mono tabular-nums pt-1">
          {CURRICULUM_STATS.totalCourses} courses · {CURRICULUM_STATS.totalModules} modules ·{' '}
          {CURRICULUM_STATS.totalHours}+ hours of video · {CURRICULUM_STATS.totalLessons} topics
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onBrowseCourses}
          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <span>Explore Courses</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <span>My Progress</span>
          <span className="font-mono tabular-nums text-xs text-slate-500">
            {overallProgress}%
          </span>
        </Link>

        <button
          type="button"
          onClick={onToggleGuide}
          aria-expanded={guideExpanded}
          aria-controls="catalog-orientation-guide"
          className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium text-sky-700 hover:bg-sky-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <HelpCircle className="w-4 h-4" aria-hidden="true" />
          <span>{guideExpanded ? 'Hide Guide' : 'How It Works'}</span>
        </button>
      </div>
    </section>
  );
}
