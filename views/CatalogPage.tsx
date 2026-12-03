'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  HelpCircle,
  PlayCircle,
  Search,
  SlidersHorizontal,
  Star,
  UserCheck,
  X,
} from 'lucide-react';
import { COURSES, CURRICULUM_STATS } from '@/data/courses';
import { CourseCategory, CourseLevel } from '@/types/lms';
import { useProgress } from '@/context/ProgressContext';
import { CourseArtwork } from '@/components/CourseArtwork';
import { formatDurationMinutes, formatNumber } from '@/utils/format';

const ALL_CATEGORIES: CourseCategory[] = [
  'Web Development',
  'AI & Machine Learning',
  'Data Structures',
  'System Design',
  'UI/UX',
];

const ALL_LEVELS: ('All' | CourseLevel)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

type SortOption = 'popular' | 'rating' | 'newest' | 'duration';
type BrowseMode = 'paginated' | 'infinite';

const PAGE_SIZE = 10;
const GUIDE_STORAGE_KEY = 'kestrel_academy_guide_hidden_v1';

const ORIENTATION_STEPS = [
  {
    step: 1,
    title: 'Pick from 10 Courses',
    description: 'Browse all 10 top courses across web, AI/ML, algorithms, databases, and cloud.',
    icon: BookOpen,
  },
  {
    step: 2,
    title: 'Part 1 & 2: Videos & Notes',
    description: 'Master every topic with curated YouTube lectures, transcripts, and saved notes.',
    icon: PlayCircle,
  },
  {
    step: 3,
    title: 'Part 3: Take Quizzes',
    description: 'After completing the topics, verify mastery with multi-format course quizzes.',
    icon: ClipboardCheck,
  },
  {
    step: 4,
    title: 'Earn Your Certificate',
    description: 'Finish all topic videos and pass the quiz to unlock your printable certificate.',
    icon: Award,
  },
] as const;

function CourseCardSkeleton() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden animate-pulse flex flex-col">
      <div className="aspect-[16/9] bg-slate-200" />
      <div className="p-5 space-y-3 flex-1">
        <div className="h-3 w-36 bg-slate-200 rounded" />
        <div className="h-5 w-4/5 bg-slate-200 rounded" />
        <div className="h-4 w-full bg-slate-100 rounded" />
        <div className="h-4 w-2/3 bg-slate-100 rounded" />
        <div className="pt-3 mt-auto border-t border-slate-100 flex items-center justify-between">
          <div className="h-3 w-24 bg-slate-200 rounded" />
          <div className="h-3 w-16 bg-slate-200 rounded" />
        </div>
      </div>
    </div>
  );
}

export function CatalogPage() {
  const { state, getCourseProgress, getOverallProgress } = useProgress();

  const [guideExpanded, setGuideExpanded] = useState<boolean>(() => {
    try {
      if (typeof window !== 'undefined') {
        return window.localStorage.getItem(GUIDE_STORAGE_KEY) !== 'true';
      }
    } catch {
      // Ignore storage access errors
    }
    return true;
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
        window.localStorage.setItem(GUIDE_STORAGE_KEY, nextExpanded ? 'false' : 'true');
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
      {/* Page Header & Summary Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium text-sky-700 tracking-wide">
              {state.learnerProfile.isSignedIn
                ? `${state.learnerProfile.track} · ${CURRICULUM_STATS.totalCourses} Career Courses`
                : `${CURRICULUM_STATS.totalCourses} Complete Career Courses · Free Open Access`}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance leading-[1.15]">
              Master 10 complete engineering, data science &amp; AI career courses
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Choose a full career path—such as Full Stack Web Developer, Software Developer, Data
              Scientist, or AI Engineer—and learn across three structured parts: curated YouTube
              videos, study &amp; timestamped notes, and mastery quizzes to earn your certificate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollToCourses}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Browse All {CURRICULUM_STATS.totalCourses} Courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <span>My Progress ({overallProgress}%)</span>
            </Link>
            {!guideExpanded && (
              <button
                type="button"
                onClick={() => toggleGuide(true)}
                aria-expanded={false}
                aria-controls="catalog-orientation-guide"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg border border-sky-200 bg-sky-50/70 text-sky-800 text-xs font-semibold hover:bg-sky-100/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
                <span>How It Works</span>
              </button>
            )}
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div className="space-y-1">
            <div className="font-mono-tabular text-2xl font-semibold text-slate-900">
              {CURRICULUM_STATS.totalCourses}
            </div>
            <div className="text-xs text-slate-500">Complete Career Courses</div>
          </div>
          <div className="space-y-1">
            <div className="font-mono-tabular text-2xl font-semibold text-slate-900">
              {CURRICULUM_STATS.totalModules}
            </div>
            <div className="text-xs text-slate-500">Structured Roadmap Modules</div>
          </div>
          <div className="space-y-1">
            <div className="font-mono-tabular text-2xl font-semibold text-slate-900">
              {CURRICULUM_STATS.totalHours}+ hrs
            </div>
            <div className="text-xs text-slate-500">Full-Length Video Lectures</div>
          </div>
          <div className="space-y-1">
            <div className="font-mono-tabular text-2xl font-semibold text-slate-900">
              {CURRICULUM_STATS.totalLessons}
            </div>
            <div className="text-xs text-slate-500">Topics with Notes &amp; Quizzes</div>
          </div>
        </div>
      </section>

      {/* Dismissible First-Time Orientation Strip */}
      {guideExpanded && (
        <section
          id="catalog-orientation-guide"
          aria-label="How Kestrel Academy works"
          className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                How Kestrel Academy Works — 4 Simple Steps
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Follow the four steps below at your own pace. All progress, notes, and quiz scores
                save automatically in your browser.
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleGuide(false)}
              aria-expanded={true}
              aria-controls="catalog-orientation-guide"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hide Guide</span>
            </button>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {ORIENTATION_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.step}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-mono-tabular font-bold flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      {item.step}
                    </span>
                    <Icon className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      Step {item.step}: {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </li>
              );
            })}
          </ol>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-500 font-medium">Quick Shortcuts:</span>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={`/course/${COURSES[0].id}`}
                className="inline-flex items-center gap-1 min-h-[36px] font-semibold text-sky-700 hover:underline"
              >
                <span>Open First Course</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1 min-h-[36px] font-semibold text-sky-700 hover:underline"
              >
                <span>View My Progress</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-1 min-h-[36px] font-semibold text-slate-700 hover:text-slate-900 hover:underline"
              >
                <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Switch Learner Profile</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Search, Filter & Browse Mode Toolbar */}
      <section aria-label="Search and filter courses" className="space-y-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by course title, instructor, topic, or keyword..."
                aria-label="Search courses by title, instructor, topic, or keyword"
                className="w-full h-11 pl-10 pr-10 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600 transition-colors"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => setSearchInput('')}
                  aria-label="Clear search query"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <select
                value={minRating}
                onChange={(e) => {
                  setMinRating(Number(e.target.value));
                  setCurrentPage(1);
                  setInfiniteCount(PAGE_SIZE);
                  triggerFilterTransition();
                }}
                aria-label="Filter by minimum star rating"
                className="h-11 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600 cursor-pointer"
              >
                <option value={0}>All Ratings</option>
                <option value={4.5}>Rated 4.5 Stars &amp; Up</option>
                <option value={4.8}>Rated 4.8 Stars &amp; Up</option>
                <option value={4.9}>Rated 4.9 Stars &amp; Up</option>
              </select>

              <div className="flex items-center gap-1.5">
                <SlidersHorizontal
                  className="w-4 h-4 text-slate-400 hidden sm:block"
                  aria-hidden="true"
                />
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as SortOption);
                    setCurrentPage(1);
                    triggerFilterTransition();
                  }}
                  aria-label="Sort courses"
                  className="h-11 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-600/20 focus:border-sky-600 cursor-pointer"
                >
                  <option value="popular">Sort: Most Popular</option>
                  <option value="rating">Sort: Highest Rated</option>
                  <option value="newest">Sort: Newest First</option>
                  <option value="duration">Sort: Shortest First</option>
                </select>
              </div>

              <div
                role="group"
                aria-label="Choose how courses load"
                className="inline-flex items-center p-1 rounded-lg bg-slate-100 border border-slate-200"
              >
                <button
                  type="button"
                  onClick={() => {
                    setBrowseMode('paginated');
                    setCurrentPage(1);
                    triggerFilterTransition();
                  }}
                  aria-pressed={browseMode === 'paginated'}
                  className={`min-h-[34px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    browseMode === 'paginated'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Page Numbers
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBrowseMode('infinite');
                    setInfiniteCount(PAGE_SIZE);
                    triggerFilterTransition();
                  }}
                  aria-pressed={browseMode === 'infinite'}
                  className={`min-h-[34px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    browseMode === 'infinite'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Auto-Load More
                </button>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by topic">
              <span className="text-xs font-medium text-slate-500 mr-1">Topics:</span>
              {ALL_CATEGORIES.map((category) => {
                const active = selectedCategories.includes(category);
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => toggleCategory(category)}
                    aria-pressed={active}
                    className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 self-start md:self-auto"
              role="group"
              aria-label="Filter by difficulty level"
            >
              {ALL_LEVELS.map((lvl) => {
                const active = selectedLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setSelectedLevel(lvl);
                      setCurrentPage(1);
                      setInfiniteCount(PAGE_SIZE);
                      triggerFilterTransition();
                    }}
                    aria-pressed={active}
                    className={`min-h-[34px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

        <div className="flex items-center justify-between text-xs text-slate-600 px-1">
          <div role="status" aria-live="polite" className="tabular-nums font-medium">
            Showing {visibleCourses.length} of {filteredAndSorted.length}{' '}
            {filteredAndSorted.length === 1 ? 'course' : 'courses'}
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="min-h-[36px] px-2 text-sky-700 font-semibold hover:underline cursor-pointer"
            >
              Reset All Filters
            </button>
          )}
        </div>
      </section>

      {/* Course Grid (3 cols desktop, 2 tablet, 1 mobile) / Skeletons / Empty State */}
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
              <BookOpen className="w-6 h-6" />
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
              className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCourses.map((course) => {
              const progress = getCourseProgress(course.id);
              const totalLessons = progress.totalLessons;

              return (
                <article
                  key={course.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-slate-300 transition-colors"
                >
                  <Link to={`/course/${course.id}`} className="block group">
                    <CourseArtwork
                      gradient={course.coverGradient}
                      accent={course.coverAccent}
                      motif={course.coverMotif}
                      title={course.title}
                      className="aspect-[16/9] w-full group-hover:opacity-95 transition-opacity"
                    />
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      {/* Clean Unboxed Metadata Line */}
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <div className="truncate">
                          <span className="font-semibold text-sky-700">{course.category}</span>
                          <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                          <span className="font-medium text-slate-700">{course.level}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono-tabular text-slate-800 font-semibold shrink-0">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          {course.rating.toFixed(1)}
                        </span>
                      </div>

                      <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                        <Link
                          to={`/course/${course.id}`}
                          className="hover:text-sky-700 transition-colors"
                        >
                          {course.title}
                        </Link>
                      </h2>

                      <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {course.subtitle}
                      </p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-100 mt-auto">
                      {/* Uniform Lesson, Duration & Progress Row */}
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="inline-flex items-center gap-2 font-mono-tabular">
                            <span>{totalLessons} topics</span>
                            <span className="text-slate-300" aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" aria-hidden="true" />
                              {formatDurationMinutes(course.durationMinutes)}
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono-tabular font-medium text-slate-700">
                            {progress.isCompleted && (
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-emerald-600"
                                aria-hidden="true"
                              />
                            )}
                            {progress.completedLessons}/{totalLessons} ({progress.percent}%)
                          </span>
                        </div>
                        <div
                          role="progressbar"
                          aria-valuenow={progress.percent}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${course.title} completion: ${progress.percent}%`}
                          className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden"
                        >
                          <div
                            className={`h-full rounded-full transition-all ${
                              progress.isCompleted
                                ? 'bg-emerald-600'
                                : progress.percent > 0
                                  ? 'bg-sky-600'
                                  : 'bg-slate-200'
                            }`}
                            style={{ width: `${progress.percent}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-1 text-xs text-slate-500">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-6 h-6 rounded-full bg-slate-900 text-white text-[10px] font-display font-bold flex items-center justify-center shrink-0"
                            aria-hidden="true"
                          >
                            {course.instructor.initials}
                          </span>
                          <div className="truncate">
                            <span className="font-medium text-slate-800">
                              {course.instructor.name}
                            </span>
                            <span className="mx-1 text-slate-300" aria-hidden="true">·</span>
                            <span className="font-mono-tabular">
                              {formatNumber(course.enrolledCount)} learners
                            </span>
                          </div>
                        </div>

                        <Link
                          to={progress.isCompleted ? `/certificate/${course.id}` : `/course/${course.id}`}
                          className="min-h-[36px] text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0 inline-flex items-center gap-1"
                        >
                          <span>
                            {progress.isCompleted ? 'View Certificate' : 'Open Course'}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Paginated Controls */}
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
              className="inline-flex items-center gap-1 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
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
                    className={`w-10 h-10 rounded-lg text-sm font-mono-tabular font-medium transition-colors cursor-pointer ${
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
              className="inline-flex items-center gap-1 min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        )}

        {/* Infinite Scroll Sentinel */}
        {browseMode === 'infinite' && hasMoreInfinite && (
          <div ref={sentinelRef} className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() =>
                setInfiniteCount((prev) => Math.min(filteredAndSorted.length, prev + PAGE_SIZE))
              }
              className="min-h-[44px] px-5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Show More Courses ({filteredAndSorted.length - infiniteCount} remaining)
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
