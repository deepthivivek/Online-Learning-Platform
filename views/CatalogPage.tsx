'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { COURSES } from '@/data/courses';
import { CourseCategory, CourseLevel } from '@/types/lms';
import { useProgress } from '@/context/ProgressContext';
import { CatalogHero } from '@/components/catalog/CatalogHero';
import { CatalogGuide } from '@/components/catalog/CatalogGuide';
import {
  BrowseMode,
  CatalogToolbar,
  SortOption,
} from '@/components/catalog/CatalogToolbar';
import { CourseCard, CourseCardSkeleton } from '@/components/catalog/CourseCard';

const PAGE_SIZE = 10;
const GUIDE_STORAGE_KEY = 'kestrel_academy_guide_open_v2';

export function CatalogPage() {
  const { state, getCourseProgress, getOverallProgress } = useProgress();

  const [guideExpanded, setGuideExpanded] = useState<boolean>(() => {
    try {
      if (typeof window !== 'undefined') {
        return window.localStorage.getItem(GUIDE_STORAGE_KEY) === 'true';
      }
    } catch {
      // Ignore storage access errors
    }
    return false;
  });

  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<CourseCategory[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<'All' | CourseLevel>('All');
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [browseMode, setBrowseMode] = useState<BrowseMode>('paginated');
  const [currentPage, setCurrentPage] = useState(1);
  const [infiniteCount, setInfiniteCount] = useState(PAGE_SIZE);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const sentinelRef = useRef<HTMLDivElement>(null);

  const toggleGuide = (nextExpanded: boolean) => {
    setGuideExpanded(nextExpanded);
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(GUIDE_STORAGE_KEY, nextExpanded ? 'true' : 'false');
      }
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim().toLowerCase());
      setCurrentPage(1);
      setInfiniteCount(PAGE_SIZE);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const triggerFilterTransition = () => {
    setIsTransitioning(true);
    window.setTimeout(() => setIsTransitioning(false), 160);
  };

  const toggleCategory = (cat: CourseCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
    setCurrentPage(1);
    setInfiniteCount(PAGE_SIZE);
    triggerFilterTransition();
  };

  const resetAllFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setSelectedCategories([]);
    setSelectedLevel('All');
    setMinRating(0);
    setSortBy('popular');
    setCurrentPage(1);
    setInfiniteCount(PAGE_SIZE);
    triggerFilterTransition();
  };

  const filteredAndSorted = useMemo(() => {
    const filtered = COURSES.filter((course) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(course.category)) {
        return false;
      }
      if (selectedLevel !== 'All' && course.level !== selectedLevel) {
        return false;
      }
      if (minRating > 0 && course.rating < minRating) {
        return false;
      }
      if (debouncedSearch) {
        const lessonKeywords = course.modules.flatMap((m) => [
          m.title,
          ...m.lessons.flatMap((l) => [l.title, l.summary]),
        ]);
        const haystack = [
          course.title,
          course.subtitle,
          course.description,
          course.category,
          course.level,
          course.instructor.name,
          course.instructor.company,
          ...lessonKeywords,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(debouncedSearch)) {
          return false;
        }
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.enrolledCount - a.enrolledCount;
        case 'rating':
          return b.rating - a.rating || b.enrolledCount - a.enrolledCount;
        case 'newest':
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        case 'duration':
          return a.durationMinutes - b.durationMinutes;
        default:
          return 0;
      }
    });
  }, [selectedCategories, selectedLevel, minRating, debouncedSearch, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const visibleCourses = useMemo(() => {
    if (browseMode === 'paginated') {
      const start = (safePage - 1) * PAGE_SIZE;
      return filteredAndSorted.slice(start, start + PAGE_SIZE);
    }
    return filteredAndSorted.slice(0, infiniteCount);
  }, [browseMode, filteredAndSorted, safePage, infiniteCount]);

  const hasMoreInfinite = browseMode === 'infinite' && infiniteCount < filteredAndSorted.length;

  useEffect(() => {
    if (browseMode !== 'infinite' || !hasMoreInfinite) return;
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsTransitioning(true);
          window.setTimeout(() => {
            setInfiniteCount((prev) => Math.min(filteredAndSorted.length, prev + PAGE_SIZE));
            setIsTransitioning(false);
          }, 220);
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [browseMode, hasMoreInfinite, filteredAndSorted.length]);

  const overallProgress = getOverallProgress();
  const hasActiveFilters =
    debouncedSearch.length > 0 ||
    selectedCategories.length > 0 ||
    selectedLevel !== 'All' ||
    minRating > 0;

  const scrollToCourses = () => {
    const el = document.getElementById('catalog-courses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <CatalogHero
        profile={state.learnerProfile}
        overallProgress={overallProgress}
        guideExpanded={guideExpanded}
        onBrowseCourses={scrollToCourses}
        onToggleGuide={() => toggleGuide(!guideExpanded)}
      />

      {guideExpanded && <CatalogGuide onHide={() => toggleGuide(false)} />}

      <CatalogToolbar
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        minRating={minRating}
        onMinRatingChange={(val) => {
          setMinRating(val);
          setCurrentPage(1);
          setInfiniteCount(PAGE_SIZE);
          triggerFilterTransition();
        }}
        sortBy={sortBy}
        onSortChange={(val) => {
          setSortBy(val);
          setCurrentPage(1);
          triggerFilterTransition();
        }}
        browseMode={browseMode}
        onBrowseModeChange={(mode) => {
          setBrowseMode(mode);
          setCurrentPage(1);
          setInfiniteCount(PAGE_SIZE);
          triggerFilterTransition();
        }}
        selectedCategories={selectedCategories}
        onToggleCategory={toggleCategory}
        selectedLevel={selectedLevel}
        onSelectLevel={(lvl) => {
          setSelectedLevel(lvl);
          setCurrentPage(1);
          setInfiniteCount(PAGE_SIZE);
          triggerFilterTransition();
        }}
        visibleCount={visibleCourses.length}
        totalFilteredCount={filteredAndSorted.length}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetAllFilters}
      />

      <section id="catalog-courses" aria-label="All 10 courses catalog">
        {isTransitioning ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: Math.min(PAGE_SIZE, Math.max(3, visibleCourses.length)) }).map(
              (_, i) => (
                <CourseCardSkeleton key={i} />
              )
            )}
          </div>
        ) : filteredAndSorted.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl py-16 px-6 text-center max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-1.5">
              No matching courses found
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Try adjusting your search keywords, category selection, or minimum rating filter.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                progress={getCourseProgress(course.id)}
              />
            ))}
          </div>
        )}

        {browseMode === 'paginated' && filteredAndSorted.length > PAGE_SIZE && (
          <nav
            aria-label="Course catalog pages"
            className="mt-8 flex items-center justify-center gap-2"
          >
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                triggerFilterTransition();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const isCurrent = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => {
                      setCurrentPage(pageNum);
                      triggerFilterTransition();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    aria-label={`Page ${pageNum}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`w-10 h-10 rounded-lg text-sm font-mono tabular-nums font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                      isCurrent
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                triggerFilterTransition();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}

        {browseMode === 'infinite' && hasMoreInfinite && (
          <div ref={sentinelRef} className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setInfiniteCount((prev) => Math.min(filteredAndSorted.length, prev + PAGE_SIZE))
              }
              className="min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              Show More Courses ({filteredAndSorted.length - infiniteCount} remaining)
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
