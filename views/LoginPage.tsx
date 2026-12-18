'use client';

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DEMO_LEARNER_PROFILES, useProgress } from '@/context/ProgressContext';
import { StepBreadcrumb } from '@/components/StepBreadcrumb';
import { SessionAndDemoColumn } from '@/components/login/SessionAndDemoColumn';
import { CustomLearnerForm } from '@/components/login/CustomLearnerForm';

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
    !dismissedNotice &&
    !profile.isSignedIn &&
    (signedOutLocally || Boolean(locationState?.signedOut));

  const handleQuickProfileSignIn = (target: { name: string; email: string; track: string }) => {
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
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <StepBreadcrumb
        trail={[
          { label: 'Courses', to: '/' },
          { label: 'Sign In' },
        ]}
      />

      <div className="space-y-1.5 max-w-2xl">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Sign in or switch learner
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Your courses, notes, and certificates are saved separately for each email on this device.
        </p>
      </div>

      {showSignedOutNotice && (
        <div
          role="status"
          className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 flex items-center justify-between gap-4 text-xs text-slate-700"
        >
          <span>You&apos;ve signed out. Choose a demo learner or enter your details below.</span>
          <button
            type="button"
            onClick={() => setDismissedNotice(true)}
            className="text-slate-600 hover:text-slate-900 font-semibold whitespace-nowrap shrink-0 cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <CustomLearnerForm
          key={formKey}
          profile={profile}
          destinationAfterLogin={destinationAfterLogin}
          onBeforeSignIn={() => {
            setSignedOutLocally(false);
            setDismissedNotice(false);
          }}
        />

        <SessionAndDemoColumn
          profile={profile}
          customSavedProfiles={customSavedProfiles}
          onQuickSignIn={handleQuickProfileSignIn}
          onSignOut={handleSignOut}
        />
      </div>
    </div>
  );
}
