'use client';

import React, { useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  LogIn,
  LogOut,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import {
  DEMO_LEARNER_PROFILES,
  LEARNER_TRACKS,
  useProgress,
} from '@/context/ProgressContext';
import { LearnerProfile } from '@/types/lms';
import { StepBreadcrumb } from '@/components/StepBreadcrumb';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'KL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

interface FieldErrors {
  name?: string;
  email?: string;
  track?: string;
}

interface CustomLearnerFormProps {
  profile: LearnerProfile;
  destinationAfterLogin: string;
  onBeforeSignIn: () => void;
}

function CustomLearnerForm({
  profile,
  destinationAfterLogin,
  onBeforeSignIn,
}: CustomLearnerFormProps) {
  const navigate = useNavigate();
  const { signInLearner } = useProgress();

  const [name, setName] = useState(profile.isSignedIn ? profile.name : '');
  const [email, setEmail] = useState(profile.isSignedIn ? profile.email : '');
  const [track, setTrack] = useState<string>(
    LEARNER_TRACKS.includes(profile.track as (typeof LEARNER_TRACKS)[number])
      ? profile.track
      : LEARNER_TRACKS[0]
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const trackSelectRef = useRef<HTMLSelectElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedTrack = track.trim();

    const nextErrors: FieldErrors = {};
    if (trimmedName.length < 2) {
      nextErrors.name =
        'Enter your full name (at least 2 characters) for your dashboard and completion certificates.';
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address (for example, learner@kestrel.dev).';
    }
    if (!trimmedTrack) {
      nextErrors.track = 'Select a target learning track.';
    }

    if (nextErrors.name || nextErrors.email || nextErrors.track) {
      setFieldErrors(nextErrors);
      if (nextErrors.name) nameInputRef.current?.focus();
      else if (nextErrors.email) emailInputRef.current?.focus();
      else if (nextErrors.track) trackSelectRef.current?.focus();
      return;
    }

    setFieldErrors({});
    onBeforeSignIn();
    signInLearner({
      name: trimmedName,
      email: trimmedEmail,
      track: trimmedTrack,
    });
    navigate(destinationAfterLogin);
  };

  const handleClearForNewUser = () => {
    setName('');
    setEmail('');
    setTrack(LEARNER_TRACKS[0]);
    setFieldErrors({});
    nameInputRef.current?.focus();
  };

  const isEditingDifferentLearner =
    !profile.isSignedIn ||
    email.trim().toLowerCase() !== profile.email.trim().toLowerCase();

  return (
    <section
      aria-label="Learner profile form"
      className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {profile.isSignedIn
              ? 'Update Profile or Sign In as Another Learner'
              : 'Sign In with Your Learner Details'}
          </h2>
          <p className="text-xs text-slate-500">
            Your name appears on the Dashboard greeting and Printable Completion Certificates.
          </p>
        </div>
        {profile.isSignedIn && (name || email) && (
          <button
            type="button"
            onClick={handleClearForNewUser}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <span>New Account</span>
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="space-y-1.5">
          <label
            htmlFor="learner-name-input"
            className="block text-xs font-semibold text-slate-800"
          >
            Full Name
          </label>
          <input
            ref={nameInputRef}
            id="learner-name-input"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) {
                setFieldErrors((prev) => ({ ...prev, name: undefined }));
              }
            }}
            placeholder="e.g. Jordan Taylor"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'learner-name-error' : undefined}
            className={`w-full h-11 px-3.5 rounded-lg border text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
              fieldErrors.name
                ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-500/20 focus:border-rose-600'
                : 'border-slate-200 bg-slate-50 focus:ring-sky-600/20 focus:border-sky-600'
            }`}
          />
          {fieldErrors.name && (
            <p
              id="learner-name-error"
              role="alert"
              className="flex items-center gap-1.5 text-xs font-medium text-rose-700 pt-0.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{fieldErrors.name}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="learner-email-input"
            className="block text-xs font-semibold text-slate-800"
          >
            Email Address
          </label>
          <input
            ref={emailInputRef}
            id="learner-email-input"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            placeholder="e.g. jordan.taylor@kestrel.dev"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'learner-email-error' : undefined}
            className={`w-full h-11 px-3.5 rounded-lg border text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 ${
              fieldErrors.email
                ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-500/20 focus:border-rose-600'
                : 'border-slate-200 bg-slate-50 focus:ring-sky-600/20 focus:border-sky-600'
            }`}
          />
          {fieldErrors.email && (
            <p
              id="learner-email-error"
              role="alert"
              className="flex items-center gap-1.5 text-xs font-medium text-rose-700 pt-0.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{fieldErrors.email}</span>
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="learner-track-select"
            className="block text-xs font-semibold text-slate-800"
          >
            Target Track
          </label>
          <select
            ref={trackSelectRef}
            id="learner-track-select"
            value={track}
            onChange={(e) => {
              setTrack(e.target.value);
              if (fieldErrors.track) {
                setFieldErrors((prev) => ({ ...prev, track: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.track)}
            aria-describedby={fieldErrors.track ? 'learner-track-error' : undefined}
            className="w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600 cursor-pointer"
          >
            {LEARNER_TRACKS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.track && (
            <p
              id="learner-track-error"
              role="alert"
              className="flex items-center gap-1.5 text-xs font-medium text-rose-700 pt-0.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{fieldErrors.track}</span>
            </p>
          )}
        </div>

        <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
          <Link
            to="/"
            className="inline-flex items-center min-h-[40px] text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Back to Course Catalog
          </Link>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>
              {isEditingDifferentLearner ? 'Sign In & Open Dashboard' : 'Save Profile'}
            </span>
          </button>
        </div>
      </form>
    </section>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, signInLearner, signOutLearner } = useProgress();
  const profile = state.learnerProfile;

  const locationState = location.state as { signedOut?: boolean; from?: string } | null;
  const [signedOutLocally, setSignedOutLocally] = useState(false);
  const [dismissedNotice, setDismissedNotice] = useState(false);

  const destinationAfterLogin = locationState?.from || '/dashboard';
  const showSignedOutNotice =
    !dismissedNotice && !profile.isSignedIn && (signedOutLocally || Boolean(locationState?.signedOut));

  const handleQuickProfileSignIn = (target: {
    name: string;
    email: string;
    track: string;
  }) => {
    setSignedOutLocally(false);
    setDismissedNotice(false);
    signInLearner({
      name: target.name,
      email: target.email,
      track: target.track,
    });
    navigate(destinationAfterLogin);
  };

  const handleSignOut = () => {
    setSignedOutLocally(true);
    setDismissedNotice(false);
    signOutLearner();
  };

  const demoEmails = new Set(DEMO_LEARNER_PROFILES.map((d) => d.email.toLowerCase()));
  const customSavedProfiles = (state.savedProfiles ?? []).filter(
    (p) => p.email && !demoEmails.has(p.email.toLowerCase())
  );

  const formKey = `${profile.isSignedIn}|${profile.name}|${profile.email}|${profile.track}`;

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <StepBreadcrumb
        trail={[
          { label: 'Browse Courses', to: '/' },
          { label: 'Learner Profile & Sign In' },
        ]}
      />

      <div className="space-y-2 max-w-2xl">
        <p className="text-xs font-medium text-sky-700">Local Learner Workspace</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
          Sign in or switch learner profile
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Each email maintains its own saved course progress, video resume timestamps, notes, quiz
          scores, and printable certificate name right in your browser—no password required.
        </p>
      </div>

      {showSignedOutNotice && (
        <div
          role="status"
          className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 flex items-center justify-between gap-4 text-xs text-slate-700"
        >
          <span>
            Signed out of active learner profile. Choose a demo profile or sign in below.
          </span>
          <button
            type="button"
            onClick={() => setDismissedNotice(true)}
            className="text-slate-600 hover:text-slate-900 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Active Session + 1-Click Demo & Saved Learner Logins */}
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
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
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
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Go to Dashboard</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-600 pt-2 border-t border-slate-100 leading-relaxed">
                No active profile is signed in. Pick a 1-click Demo Learner below or enter your
                name, email, and track to save progress under your own profile.
              </p>
            )}
          </section>

          {customSavedProfiles.length > 0 && (
            <section
              aria-label="Your saved local accounts"
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="space-y-1">
                <h2 className="font-display text-base font-bold text-slate-900">
                  Saved Learner Accounts
                </h2>
                <p className="text-xs text-slate-500">
                  Resume a profile you previously created on this device.
                </p>
              </div>
              <div className="space-y-2.5">
                {customSavedProfiles.map((saved) => {
                  const isActive =
                    profile.isSignedIn &&
                    profile.email.toLowerCase() === saved.email.toLowerCase();
                  return (
                    <button
                      key={saved.email}
                      type="button"
                      onClick={() => handleQuickProfileSignIn(saved)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                        isActive
                          ? 'border-sky-600 bg-sky-50/70'
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="text-sm font-semibold text-slate-900 truncate">
                          {saved.name}
                        </div>
                        <div className="text-xs text-slate-600 truncate">{saved.email}</div>
                        <div className="text-[11px] text-sky-700 truncate">{saved.track}</div>
                      </div>
                      <span className="text-xs font-semibold text-sky-700 whitespace-nowrap shrink-0 pt-0.5">
                        {isActive ? 'Active' : 'Sign In'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          <section
            aria-label="1-click demo learner sign in"
            className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
          >
            <div className="space-y-1">
              <h2 className="font-display text-base font-bold text-slate-900">
                1-Click Demo Learner Sign-In
              </h2>
              <p className="text-xs text-slate-500">
                Switch tracks instantly to preview track-specific progress and certificates.
              </p>
            </div>

            <div className="space-y-2.5">
              {DEMO_LEARNER_PROFILES.map((demo) => {
                const isActive =
                  profile.isSignedIn &&
                  profile.email.toLowerCase() === demo.email.toLowerCase();
                return (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => handleQuickProfileSignIn(demo)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                      isActive
                        ? 'border-sky-600 bg-sky-50/70'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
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
        <CustomLearnerForm
          key={formKey}
          profile={profile}
          destinationAfterLogin={destinationAfterLogin}
          onBeforeSignIn={() => {
            setSignedOutLocally(false);
            setDismissedNotice(false);
          }}
        />
      </div>
    </div>
  );
}
