'use client';

import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, LogIn, UserPlus } from 'lucide-react';
import { LEARNER_TRACKS, useProgress } from '@/context/ProgressContext';
import { LearnerProfile } from '@/types/lms';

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

export function CustomLearnerForm({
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
    !profile.isSignedIn || email.trim().toLowerCase() !== profile.email.trim().toLowerCase();

  return (
    <section
      aria-label="Learner profile form"
      className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {profile.isSignedIn ? 'Your Learner Details' : 'Sign In with Your Details'}
          </h2>
          <p className="text-xs text-slate-500">
            Your name appears on your dashboard and completion certificates.
          </p>
        </div>
        {profile.isSignedIn && (name || email) && (
          <button
            type="button"
            onClick={handleClearForNewUser}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <UserPlus className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <span>New Account</span>
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div className="space-y-1.5">
          <label htmlFor="learner-name-input" className="block text-xs font-semibold text-slate-800">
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
            className="w-full max-w-full h-11 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600 cursor-pointer"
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
            className="inline-flex items-center min-h-[40px] text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors rounded focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            Back to Course Catalog
          </Link>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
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
