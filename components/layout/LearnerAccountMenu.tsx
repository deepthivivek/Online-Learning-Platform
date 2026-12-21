'use client';

import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, LogIn, LogOut, UserCheck } from 'lucide-react';
import { LearnerProfile } from '@/types/lms';

interface LearnerAccountMenuProps {
  profile: LearnerProfile;
  overallProgress: number;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onSignOut: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'KL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function LearnerAccountMenu({
  profile,
  overallProgress,
  isOpen,
  onToggle,
  onClose,
  onSignOut,
}: LearnerAccountMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuItemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (isOpen) {
      window.requestAnimationFrame(() => menuItemRefs.current[0]?.focus());
    }
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const handleMenuItemKeyDown = (e: React.KeyboardEvent<HTMLElement>, idx: number) => {
    const items = menuItemRefs.current.filter((el): el is HTMLElement => el !== null);
    if (items.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(idx + 1) % items.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  if (!profile.isSignedIn) {
    return (
      <Link
        to="/login"
        className="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-slate-800 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Sign In</span>
      </Link>
    );
  }

  return (
    <div ref={containerRef} className="relative hidden sm:block">
      <button
        ref={triggerRef}
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls="learner-account-menu"
        aria-haspopup="menu"
        aria-label={`Learner menu for ${profile.name}`}
        className="inline-flex items-center gap-2 min-h-[40px] pl-2 pr-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        <span
          className="w-6 h-6 rounded-full bg-sky-700 text-white text-[11px] font-display font-bold flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          {getInitials(profile.name)}
        </span>
        <span className="text-xs font-semibold text-slate-800 max-w-[120px] truncate">
          {profile.name}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id="learner-account-menu"
          role="menu"
          aria-label="Learner account menu"
          className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-xl shadow-lg p-2 space-y-1 z-50"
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
              <span className="font-mono tabular-nums">{overallProgress}% complete</span>
            </div>
          </div>

          <Link
            ref={(el) => {
              menuItemRefs.current[0] = el;
            }}
            to="/login"
            role="menuitem"
            onKeyDown={(e) => handleMenuItemKeyDown(e, 0)}
            onClick={onClose}
            className="flex items-center gap-2.5 min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            <UserCheck className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
            <span>Switch Learner / Edit Profile</span>
          </Link>

          <button
            ref={(el) => {
              menuItemRefs.current[1] = el;
            }}
            type="button"
            role="menuitem"
            onKeyDown={(e) => handleMenuItemKeyDown(e, 1)}
            onClick={onSignOut}
            className="w-full flex items-center gap-2.5 min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium text-rose-700 hover:bg-rose-50 transition-colors text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </div>
  );
}
