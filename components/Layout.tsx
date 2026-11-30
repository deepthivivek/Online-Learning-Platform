'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  LogIn,
  LogOut,
  Menu,
  Play,
  RotateCcw,
  UserCheck,
  X,
} from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import { COURSES } from '@/data/courses';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'KL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    state,
    getContinueLearningCourses,
    getOverallProgress,
    resetDemoData,
    signOutLearner,
  } = useProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [learnerMenuOpen, setLearnerMenuOpen] = useState(false);
  const [resetConfirmed, setResetConfirmed] = useState(false);

  const menuContainerRef = useRef<HTMLDivElement>(null);

  const continueList = getContinueLearningCourses();
  const overallProgress = getOverallProgress();
  const primaryCourse = continueList[0]?.course ?? COURSES[0];
  const primaryLessonId =
    continueList[0]?.summary.resumeLessonId ||
    primaryCourse.modules[0]?.lessons[0]?.id ||
    '';

  const resumeHref = primaryLessonId
    ? `/learn/${primaryCourse.id}/${primaryLessonId}`
    : `/course/${primaryCourse.id}`;

  const profile = state.learnerProfile;

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setLearnerMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLearnerMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleReset = () => {
    resetDemoData();
    setResetConfirmed(true);
    window.setTimeout(() => setResetConfirmed(false), 2600);
  };

  const handleSignOut = () => {
    setLearnerMenuOpen(false);
    setMobileMenuOpen(false);
    signOutLearner();
    navigate('/login');
  };

  const isCatalogActive = location.pathname === '/' || location.pathname.startsWith('/course/');
  const isDashboardActive = location.pathname === '/dashboard';
  const isCertActive = location.pathname.startsWith('/certificate/');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Sticky Navigation Header */}
      <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
          >
            Kestrel Academy
          </Link>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            <Link
              to="/"
              className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                isCatalogActive
                  ? 'text-slate-900 border-sky-600'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Catalog
            </Link>
            <Link
              to="/dashboard"
              className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                isDashboardActive
                  ? 'text-slate-900 border-sky-600'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              My Dashboard
            </Link>
            <Link
              to={`/certificate/${primaryCourse.id}`}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                isCertActive
                  ? 'text-slate-900 border-sky-600'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Certificates
            </Link>
          </nav>

          {/* Zone 3: Overall Progress + Continue Learning + Active Learner Badge / Sign In */}
          <div className="flex items-center gap-3 shrink-0" ref={menuContainerRef}>
            <Link
              to="/dashboard"
              title="Overall curriculum completion"
              className="hidden xl:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Progress</span>
              <span className="font-mono-tabular font-semibold text-slate-900">
                {overallProgress}%
              </span>
            </Link>

            <Link
              to={resumeHref}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Continue Learning</span>
            </Link>

            {profile.isSignedIn ? (
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setLearnerMenuOpen((prev) => !prev)}
                  aria-expanded={learnerMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  <span className="w-6 h-6 rounded-full bg-sky-700 text-white text-[11px] font-display font-bold flex items-center justify-center shrink-0">
                    {getInitials(profile.name)}
                  </span>
                  <span className="text-xs font-semibold text-slate-800 max-w-[120px] truncate">
                    {profile.name}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </button>

                {learnerMenuOpen && (
                  <div
                    role="menu"
                    aria-label="Learner account menu"
                    className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-lg p-2 space-y-1 z-50"
                  >
                    <div className="px-3 py-2.5 border-b border-slate-100 space-y-0.5">
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {profile.name}
                      </div>
                      {profile.email && (
                        <div className="text-xs text-slate-500 truncate">{profile.email}</div>
                      )}
                      <div className="text-xs font-medium text-sky-700 truncate pt-0.5">
                        {profile.track} ·{' '}
                        <span className="font-mono-tabular">{overallProgress}% complete</span>
                      </div>
                    </div>

                    <Link
                      to="/login"
                      role="menuitem"
                      onClick={() => setLearnerMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                    >
                      <UserCheck className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      <span>Switch Learner / Edit Profile</span>
                    </Link>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-rose-700 hover:bg-rose-50 transition-colors text-left cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5 shrink-0" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
            <div className="px-3 py-2 mb-2 border-b border-slate-100 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-900 truncate">
                  {profile.isSignedIn ? profile.name : 'Guest Learner'}
                </div>
                <div className="text-xs text-sky-700 truncate">{profile.track}</div>
              </div>
              <span className="font-mono-tabular text-xs font-semibold text-slate-700 shrink-0">
                {overallProgress}% complete
              </span>
            </div>
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Catalog
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              My Dashboard
            </Link>
            <Link
              to={`/certificate/${primaryCourse.id}`}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Certificates
            </Link>
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              {profile.isSignedIn ? 'Switch Learner Profile' : 'Sign In'}
            </Link>
            {profile.isSignedIn && (
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-rose-700 hover:bg-rose-50 cursor-pointer"
              >
                Sign Out
              </button>
            )}
            <Link
              to={resumeHref}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-slate-900 hover:bg-slate-800"
            >
              Continue Learning
            </Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-slate-200 bg-white mt-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-sm text-slate-500">
            <span className="font-display font-semibold text-slate-800">Kestrel Academy</span>
            <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
            <span>Interactive Engineering &amp; Design Curriculum</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <Link to="/" className="text-slate-600 hover:text-slate-900 transition-colors">
              Catalog
            </Link>
            <Link to="/dashboard" className="text-slate-600 hover:text-slate-900 transition-colors">
              Dashboard
            </Link>
            <Link to="/login" className="text-slate-600 hover:text-slate-900 transition-colors">
              Learner Profile
            </Link>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {resetConfirmed ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Demo Data Restored</span>
                </>
              ) : (
                <>
                  <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                  <span>Reset Demo Data</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
