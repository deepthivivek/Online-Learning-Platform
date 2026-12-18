'use client';

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundCardProps {
  title?: string;
  description?: string;
  backTo?: string;
  backLabel?: string;
}

export function NotFoundCard({
  title = 'Content Not Found',
  description = 'The course, lesson, or quiz you requested could not be found. It may have moved or the URL may be incomplete.',
  backTo = '/',
  backLabel = 'Back to Course Catalog',
}: NotFoundCardProps) {
  return (
    <div className="max-w-xl mx-auto px-4 py-20">
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
        <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center mx-auto mb-5">
          <Compass className="w-6 h-6" />
        </div>
        <h1 className="font-display text-xl font-bold text-slate-900 mb-2">{title}</h1>
        <p className="text-sm text-slate-600 leading-relaxed mb-6">{description}</p>
        <Link
          to={backTo}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backLabel}</span>
        </Link>
      </div>
    </div>
  );
}
