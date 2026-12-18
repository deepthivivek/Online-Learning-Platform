'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { LearnerProfile } from '@/types/lms';

interface MobileNavDrawerProps {
  isOpen: boolean;
  profile: LearnerProfile;
  overallProgress: number;
  primaryCourseId: string;
  resumeHref: string;
  isFrontPage: boolean;
  isCatalogActive: boolean;
  isDashboardActive: boolean;
  isCertActive: boolean;
  onClose: () => void;
  onSignOut: () => void;
}

export function MobileNavDrawer({
  isOpen,
  profile,
  overallProgress,
  primaryCourseId,
  resumeHref,
  isFrontPage,
  isCatalogActive,
  isDashboardActive,
  isCertActive,
  onClose,
  onSignOut,
}: MobileNavDrawerProps) {
  if (!isOpen) return null;

  return (
    <nav
      id="mobile-navigation-drawer"
      aria-label="Mobile navigation"
      className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1.5 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain"
    >
      <div className="px-3 py-2 mb-2 border-b border-slate-100 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-slate-900 truncate">
            {profile.isSignedIn ? profile.name : 'Guest Learner'}
          </div>
          <div className="text-xs text-sky-700 truncate">{profile.track}</div>
        </div>
        <span className="font-mono tabular-nums text-xs font-semibold text-slate-700 shrink-0">
          {overallProgress}% complete
        </span>
      </div>

      <Link
        to="/"
        aria-current={isCatalogActive ? 'page' : undefined}
        onClick={onClose}
        className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        Browse Courses
      </Link>
      <Link
        to="/dashboard"
        aria-current={isDashboardActive ? 'page' : undefined}
        onClick={onClose}
        className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        My Progress
      </Link>
      <Link
        to={`/certificate/${primaryCourseId}`}
        aria-current={isCertActive ? 'page' : undefined}
        onClick={onClose}
        className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        Certificates
      </Link>
      <Link
        to="/login"
        onClick={onClose}
        className="flex items-center min-h-[44px] px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        {profile.isSignedIn ? 'Switch Learner Profile' : 'Sign In'}
      </Link>

      {profile.isSignedIn && (
        <button
          type="button"
          onClick={onSignOut}
          className="w-full flex items-center min-h-[44px] text-left px-3 py-2.5 rounded-lg text-sm font-medium text-rose-700 hover:bg-rose-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          Sign Out
        </button>
      )}

      {!isFrontPage && (
        <Link
          to={resumeHref}
          onClick={onClose}
          className="flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          Continue Learning
        </Link>
      )}
    </nav>
  );
}
