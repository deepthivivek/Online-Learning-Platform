'use client';

import React from 'react';
import { Award, BookOpen, ClipboardCheck, PlayCircle, X } from 'lucide-react';

const ORIENTATION_STEPS = [
  {
    step: 1,
    title: 'Choose a course',
    description: 'Open any of the 10 career paths to review its modules.',
    icon: BookOpen,
  },
  {
    step: 2,
    title: 'Watch & take notes',
    description: 'Follow video lessons with live transcripts and timestamped notes.',
    icon: PlayCircle,
  },
  {
    step: 3,
    title: 'Pass the quiz',
    description: 'Check your understanding with instant feedback and explanations.',
    icon: ClipboardCheck,
  },
  {
    step: 4,
    title: 'Get your certificate',
    description: 'Print or save your completion certificate as a PDF.',
    icon: Award,
  },
] as const;

interface CatalogGuideProps {
  onHide: () => void;
}

export function CatalogGuide({ onHide }: CatalogGuideProps) {
  return (
    <section
      id="catalog-orientation-guide"
      aria-label="How Kestrel Academy works"
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-base font-bold text-slate-900">
          How learning works in 4 simple steps
        </h2>
        <button
          type="button"
          onClick={onHide}
          aria-expanded={true}
          aria-controls="catalog-orientation-guide"
          aria-label="Close how it works guide"
          className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Close</span>
        </button>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {ORIENTATION_STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <li
              key={item.step}
              className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5"
            >
              <div className="flex items-center gap-2 text-slate-900">
                <Icon className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-sm font-semibold">
                  {item.step}. {item.title}
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
