'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, LogOut, UserCheck } from 'lucide-react';
import { DEMO_LEARNER_PROFILES } from '@/context/ProgressContext';
import { LearnerProfile, SavedLearnerSummary } from '@/types/lms';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'KL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

interface SessionAndDemoColumnProps {
  profile: LearnerProfile;
  customSavedProfiles: SavedLearnerSummary[];
  onQuickSignIn: (target: { name: string; email: string; track: string }) => void;
  onSignOut: () => void;
}

export function SessionAndDemoColumn({
  profile,
  customSavedProfiles,
  onQuickSignIn,
  onSignOut,
}: SessionAndDemoColumnProps) {
  return (
    <div className="lg:col-span-5 space-y-5">
      {profile.isSignedIn && (
        <section
          aria-label="Current learner session"
          className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-slate-500">Current Session</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Signed In</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-900 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
              {getInitials(profile.name)}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-slate-900 truncate">{profile.name}</div>
              <div className="text-xs text-slate-500 truncate">{profile.email}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <span>My Progress</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </section>
      )}

      {customSavedProfiles.length > 0 && (
        <section
          aria-label="Your saved local accounts"
          className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
        >
          <h2 className="font-display text-sm font-bold text-slate-900">Saved on This Device</h2>
          <div className="space-y-2">
            {customSavedProfiles.map((saved) => {
              const isActive =
                profile.isSignedIn && profile.email.toLowerCase() === saved.email.toLowerCase();
              return (
                <button
                  key={saved.email}
                  type="button"
                  onClick={() => onQuickSignIn(saved)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                    isActive
                      ? 'border-sky-600 bg-sky-50/70'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate">{saved.name}</div>
                    <div className="text-xs text-slate-500 truncate">{saved.email}</div>
                  </div>
                  <span className="text-xs font-semibold text-sky-700 shrink-0">
                    {isActive ? 'Active' : 'Use'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <section
        aria-label="Quick demo accounts"
        className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
      >
        <div>
          <h2 className="font-display text-sm font-bold text-slate-900">Quick Demo Accounts</h2>
          <p className="text-xs text-slate-500 mt-0.5">Try the platform with sample progress.</p>
        </div>

        <div className="space-y-2">
          {DEMO_LEARNER_PROFILES.map((demo) => {
            const isActive =
              profile.isSignedIn && profile.email.toLowerCase() === demo.email.toLowerCase();
            return (
              <button
                key={demo.id}
                type="button"
                onClick={() => onQuickSignIn(demo)}
                className={`w-full text-left px-3.5 py-3 rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  isActive
                    ? 'border-sky-600 bg-sky-50/70'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                    <span className="truncate">{demo.name}</span>
                  </div>
                  <div className="text-xs text-slate-500 truncate pl-6">{demo.track}</div>
                </div>
                <span className="text-xs font-semibold text-sky-700 shrink-0">
                  {isActive ? 'Active' : 'Sign In'}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
