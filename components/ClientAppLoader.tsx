'use client';

import React, { useEffect, useSyncExternalStore } from 'react';
import { AppRouter } from '@/components/AppRouter';

function emptySubscribe() {
  return () => {};
}

function normalizeDirectPathToHash() {
  if (typeof window === 'undefined') return;
  const { pathname, search, hash } = window.location;
  if (pathname !== '/' && (!hash || hash === '#')) {
    const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
    window.history.replaceState(null, '', `/#${cleanPath}${search || ''}`);
  }
}

export function ClientAppLoader() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (mounted) {
    normalizeDirectPathToHash();
  }

  useEffect(() => {
    normalizeDirectPathToHash();
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="h-16 bg-white border-b border-slate-200" />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-6">
          <div className="h-52 bg-white border border-slate-200 rounded-xl animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-72 bg-white border border-slate-200 rounded-xl animate-pulse" />
            <div className="h-72 bg-white border border-slate-200 rounded-xl animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return <AppRouter />;
}
