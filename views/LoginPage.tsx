'use client';

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, LogIn, LogOut, UserCheck } from 'lucide-react';
import {
  DEMO_LEARNER_PROFILES,
  LEARNER_TRACKS,
  useProgress,
} from '@/context/ProgressContext';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'KL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function LoginPage() {
  const navigate = useNavigate();
  const { state, signInLearner, signOutLearner } = useProgress();
  const profile = state.learnerProfile;

  const [name, setName] = useState(profile.isSignedIn ? profile.name : '');
  const [email, setEmail] = useState(profile.isSignedIn ? profile.email : '');
  const [track, setTrack] = useState<string>(
    LEARNER_TRACKS.includes(profile.track as (typeof LEARNER_TRACKS)[number])
      ? profile.track
      : LEARNER_TRACKS[0]
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedTrack = track.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your full name for your dashboard and completion certificates.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address (for example, learner@kestrel.dev).');
      return;
    }
    if (!trimmedTrack) {
      setErrorMsg('Please select a target learning track.');
      return;
    }

    setErrorMsg(null);
    signInLearner({
      name: trimmedName,
      email: trimmedEmail,
      track: trimmedTrack,
    });
    navigate('/dashboard');
  };

  const handleDemoLogin = (demo: (typeof DEMO_LEARNER_PROFILES)[number]) => {
    setErrorMsg(null);
    setName(demo.name);
    setEmail(demo.email);
    setTrack(demo.track);
    signInLearner({
      name: demo.name,
      email: demo.email,
      track: demo.track,
    });
    navigate('/dashboard');
  };

  const handleSignOut = () => {
    signOutLearner();
    setName('');
    setEmail('');
    setSavedNotice('Signed out of active learner profile. Choose a demo profile or sign in below.');
  };

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <div className="space-y-2 max-w-2xl">
        <p className="text-xs font-medium text-sky-700">Local Learner Workspace</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
          Sign in or switch learner profile
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Your name, target track, study streaks, video timestamps, and printable certificate
          details persist locally in your browser without external accounts.
        </p>
      </div>

      {savedNotice && (
        <div
          role="status"
          className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 flex items-center justify-between gap-4 text-xs text-slate-700"
        >
          <span>{savedNotice}</span>
          <button
            type="button"
            onClick={() => setSavedNotice(null)}
            className="text-slate-500 hover:text-slate-900 font-medium cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Active Session + 1-Click Demo Learner Logins */}
        <div className="lg:col-span-5 space-y-6">
          <section
            aria-label="Current learner session"
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-base font-bold text-slate-900">
                Active Learner Session
              </h2>
              {profile.isSignedIn ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Signed In</span>
                </span>
              ) : (
                <span className="text-xs font-medium text-slate-500">Signed Out</span>
              )}
            </div>

            {profile.isSignedIn ? (
              <div className="space-y-4 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-slate-900 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                    {getInitials(profile.name)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 truncate">{profile.name}</div>
                    <div className="text-xs text-slate-500 truncate">
                      {profile.email || 'Local workspace profile'}
                    </div>
                    <div className="text-xs font-medium text-sky-700 truncate mt-0.5">
                      {profile.track}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Go to Dashboard</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-600 pt-2 border-t border-slate-100 leading-relaxed">
                No active profile is signed in. Pick a 1-click Demo Learner below or enter your
                name, email, and track to personalize your dashboard and certificates.
              </p>
            )}
          </section>

          <section
            aria-label="1-click demo learner sign in"
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
          >
            <div className="space-y-1">
              <h2 className="font-display text-base font-bold text-slate-900">
                1-Click Demo Learner Sign-In
              </h2>
              <p className="text-xs text-slate-500">
                Switch tracks instantly to preview personalized dashboards and certificates.
              </p>
            </div>

            <div className="space-y-2.5">
              {DEMO_LEARNER_PROFILES.map((demo) => {
                const isActive =
                  profile.isSignedIn &&
                  profile.name === demo.name &&
                  profile.track === demo.track;
                return (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => handleDemoLogin(demo)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                      isActive
                        ? 'border-sky-600 bg-sky-50/70'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-sky-700 shrink-0" />
                        <span className="truncate">{demo.label}</span>
                      </div>
                      <div className="text-xs text-slate-600 truncate">
                        {demo.name} · {demo.email}
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        {demo.description}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-sky-700 whitespace-nowrap shrink-0 pt-0.5">
                      {isActive ? 'Active' : 'Sign In'}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column: Custom Learner Sign-In Form */}
        <section
          aria-label="Learner profile form"
          className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
        >
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Sign In with Custom Learner Details
            </h2>
            <p className="text-xs text-slate-500">
              Your name appears on the Dashboard greeting and Printable Completion Certificates.
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-xs font-medium text-rose-800"
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="space-y-1.5">
              <label
                htmlFor="learner-name-input"
                className="block text-xs font-semibold text-slate-800"
              >
                Full Name
              </label>
              <input
                id="learner-name-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Jordan Taylor"
                required
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="learner-email-input"
                className="block text-xs font-semibold text-slate-800"
              >
                Email Address
              </label>
              <input
                id="learner-email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. jordan.taylor@kestrel.dev"
                required
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="learner-track-select"
                className="block text-xs font-semibold text-slate-800"
              >
                Target Track
              </label>
              <select
                id="learner-track-select"
                value={track}
                onChange={(e) => setTrack(e.target.value)}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600 cursor-pointer"
              >
                {LEARNER_TRACKS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
              <Link
                to="/"
                className="text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Back to Course Catalog
              </Link>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>{profile.isSignedIn ? 'Save & Switch Profile' : 'Sign In'}</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
