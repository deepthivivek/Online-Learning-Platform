'use client';

import React from 'react';
import { Search, X } from 'lucide-react';
import { CourseCategory, CourseLevel } from '@/types/lms';

export type SortOption = 'popular' | 'rating' | 'newest' | 'duration';
export type BrowseMode = 'paginated' | 'infinite';

const ALL_CATEGORIES: CourseCategory[] = [
  'Web Development',
  'AI & Machine Learning',
  'Data Structures',
  'System Design',
  'UI/UX',
];

const ALL_LEVELS: ('All' | CourseLevel)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

interface CatalogToolbarProps {
  searchInput: string;
  onSearchChange: (val: string) => void;
  minRating: number;
  onMinRatingChange: (val: number) => void;
  sortBy: SortOption;
  onSortChange: (val: SortOption) => void;
  browseMode: BrowseMode;
  onBrowseModeChange: (mode: BrowseMode) => void;
  selectedCategories: CourseCategory[];
  onToggleCategory: (cat: CourseCategory) => void;
  selectedLevel: 'All' | CourseLevel;
  onSelectLevel: (lvl: 'All' | CourseLevel) => void;
  visibleCount: number;
  totalFilteredCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

export function CatalogToolbar({
  searchInput,
  onSearchChange,
  minRating,
  onMinRatingChange,
  sortBy,
  onSortChange,
  browseMode,
  onBrowseModeChange,
  selectedCategories,
  onToggleCategory,
  selectedLevel,
  onSelectLevel,
  visibleCount,
  totalFilteredCount,
  hasActiveFilters,
  onResetFilters,
}: CatalogToolbarProps) {
  return (
    <section aria-label="Search and filter courses" className="space-y-3">
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search courses, topics, or instructors..."
              aria-label="Search courses, topics, or instructors"
              className="w-full h-11 pl-10 pr-10 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600 transition-colors"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 min-w-0">
            <select
              value={minRating}
              onChange={(e) => onMinRatingChange(Number(e.target.value))}
              aria-label="Filter by minimum rating"
              className="h-11 max-w-full px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600 cursor-pointer"
            >
              <option value={0}>All Ratings</option>
              <option value={4.5}>4.5+ Stars</option>
              <option value={4.8}>4.8+ Stars</option>
              <option value={4.9}>4.9+ Stars</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort courses"
              className="h-11 max-w-full px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600 cursor-pointer"
            >
              <option value="popular">Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
              <option value="duration">Shortest</option>
            </select>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by topic">
            {ALL_CATEGORIES.map((category) => {
              const active = selectedCategories.includes(category);
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onToggleCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    active
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 self-start lg:self-auto"
            role="group"
            aria-label="Filter by difficulty level"
          >
            {ALL_LEVELS.map((lvl) => {
              const active = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onSelectLevel(lvl)}
                  aria-pressed={active}
                  className={`min-h-[34px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl === 'All' ? 'All Levels' : lvl}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 px-1">
        <div className="flex items-center gap-3">
          <div role="status" aria-live="polite" className="font-mono tabular-nums font-medium">
            Showing {visibleCount} of {totalFilteredCount}{' '}
            {totalFilteredCount === 1 ? 'course' : 'courses'}
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="min-h-[32px] px-2 text-sky-700 font-semibold hover:underline cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              Clear filters
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Course list layout mode"
          className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-slate-200/70"
        >
          <button
            type="button"
            onClick={() => onBrowseModeChange('paginated')}
            aria-pressed={browseMode === 'paginated'}
            className={`min-h-[30px] px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
              browseMode === 'paginated'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Pages
          </button>
          <button
            type="button"
            onClick={() => onBrowseModeChange('infinite')}
            aria-pressed={browseMode === 'infinite'}
            className={`min-h-[30px] px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
              browseMode === 'infinite'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Scroll All
          </button>
        </div>
      </div>
    </section>
  );
}
