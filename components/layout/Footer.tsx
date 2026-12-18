'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { Check, RotateCcw } from 'lucide-react';

interface FooterProps {
  primaryCourseId: string;
  resetConfirmed: boolean;
  onReset: () => void;
}

export function Footer({ primaryCourseId, resetConfirmed, onReset }: FooterProps) {
  return (
    <footer className="print:hidden border-t border-slate-200 bg-white mt-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="text-xs sm:text-sm text-slate-500">
          <span className="font-display font-semibold text-slate-800">Kestrel Academy</span>
          <span className="mx-2 text-slate-300" aria-hidden="true">
            ·
          </span>
          <span>Self-paced courses · Progress saved in your browser</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
          <Link
            to="/"
            className="inline-flex items-center min-h-[36px] text-slate-600 hover:text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded"
          >
            Courses
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center min-h-[36px] text-slate-600 hover:text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded"
          >
            My Progress
          </Link>
          <Link
            to={`/certificate/${primaryCourseId}`}
            className="inline-flex items-center min-h-[36px] text-slate-600 hover:text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded"
          >
            Certificates
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center min-h-[36px] text-slate-600 hover:text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 rounded"
          >
            Sign In
          </Link>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            {resetConfirmed ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span>Reset Done</span>
              </>
            ) : (
              <>
                <RotateCcw className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>Reset Demo</span>
              </>
            )}
          </button>

          <span role="status" aria-live="polite" className="sr-only">
            {resetConfirmed ? 'Sample progress and learner data restored.' : ''}
          </span>
        </div>
      </div>
    </footer>
  );
}
