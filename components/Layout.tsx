'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Play, X } from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import { COURSES } from '@/data/courses';
import { LearnerAccountMenu } from '@/components/layout/LearnerAccountMenu';
import { MobileNavDrawer } from '@/components/layout/MobileNavDrawer';
import { Footer } from '@/components/layout/Footer';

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

  const mainRef = useRef<HTMLElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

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
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileMenuOpen]);

  const handleSkipToMain = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    mainRef.current?.focus();
    mainRef.current?.scrollIntoView({ block: 'start' });
  };

  const handleReset = useCallback(() => {
    resetDemoData();
    setResetConfirmed(true);
    window.setTimeout(() => setResetConfirmed(false), 2600);
  }, [resetDemoData]);

  const handleSignOut = useCallback(() => {
    setLearnerMenuOpen(false);
    setMobileMenuOpen(false);
    signOutLearner();
    navigate('/login', { state: { signedOut: true } });
  }, [navigate, signOutLearner]);

  const isFrontPage = location.pathname === '/';
  const isCatalogActive = isFrontPage || location.pathname.startsWith('/course/');
  const isDashboardActive = location.pathname === '/dashboard';
  const isCertActive = location.pathname.startsWith('/certificate/');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        onClick={handleSkipToMain}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[9999] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-slate-900 focus:text-white focus:text-xs focus:font-semibold focus:shadow-lg print:hidden"
      >
        Skip to main content
      </a>

      <header className="print:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 py-1.5 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            Kestrel Academy
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            <Link
              to="/"
              aria-current={isCatalogActive ? 'page' : undefined}
              className={`inline-flex items-center min-h-[40px] py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                isCatalogActive
                  ? 'text-slate-900 border-sky-600'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Courses
            </Link>
            <Link
              to="/dashboard"
              aria-current={isDashboardActive ? 'page' : undefined}
              className={`inline-flex items-center min-h-[40px] py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                isDashboardActive
                  ? 'text-slate-900 border-sky-600'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              My Progress
            </Link>
            <Link
              to={`/certificate/${primaryCourse.id}`}
              aria-current={isCertActive ? 'page' : undefined}
              className={`inline-flex items-center min-h-[40px] py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                isCertActive
                  ? 'text-slate-900 border-sky-600'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Certificates
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            {!isFrontPage && (
              <Link
                to={resumeHref}
                className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Continue Lesson</span>
              </Link>
            )}

            <LearnerAccountMenu
              profile={profile}
              overallProgress={overallProgress}
              isOpen={learnerMenuOpen}
              onToggle={() => setLearnerMenuOpen((prev) => !prev)}
              onClose={() => setLearnerMenuOpen(false)}
              onSignOut={handleSignOut}
            />

            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <MobileNavDrawer
          isOpen={mobileMenuOpen}
          profile={profile}
          overallProgress={overallProgress}
          primaryCourseId={primaryCourse.id}
          resumeHref={resumeHref}
          isFrontPage={isFrontPage}
          isCatalogActive={isCatalogActive}
          isDashboardActive={isDashboardActive}
          isCertActive={isCertActive}
          onClose={() => setMobileMenuOpen(false)}
          onSignOut={handleSignOut}
        />
      </header>

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 focus:outline-none print:m-0 print:p-0"
      >
        {children}
      </main>

      <Footer
        primaryCourseId={primaryCourse.id}
        resetConfirmed={resetConfirmed}
        onReset={handleReset}
      />
    </div>
  );
}
