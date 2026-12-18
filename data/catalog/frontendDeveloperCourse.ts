import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';
import { frontendDeveloperFoundationModules } from './frontendDeveloperFoundationModules';

export const frontendDeveloperCourse: Course = {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    subtitle:
      'Complete Frontend roadmap: HTML5 & CSS Grid/Container Queries, Accessibility, JS Runtime, TypeScript, React & Next.js Performance.',
    description:
      'Master modern web interface engineering from semantic markup and responsive layout engines to runtime performance and React/Next.js architecture. This four-module Frontend Developer roadmap guides you through HTML5, complete CSS & Container Queries, WCAG accessibility & browser observers, JavaScript & TypeScript, and typed React/Next.js web apps.',
    category: 'Web Development',
    level: 'Beginner',
    rating: 4.8,
    enrolledCount: 44300,
    durationMinutes: 2350,
    updatedAt: '2026-10-16',
    coverGradient: 'from-blue-950 via-slate-900 to-sky-900',
    coverAccent: '#60A5FA',
    coverMotif: 'storage-b-tree',
    instructor: {
      name: 'Nadia Patel',
      role: 'Staff Frontend Engineer',
      company: 'Linear Design Labs',
      bio: 'Specializes in browser rendering performance, accessible component systems, and Core Web Vitals optimization.',
      initials: 'NP',
      coursesCount: 3,
      studentsCount: 53600,
    },
    modules: [
      ...frontendDeveloperFoundationModules,
      {
        id: 'fe-mod-3',
        title: 'Module 3: JavaScript & TypeScript Engineering',
        description:
          'Deepen JavaScript runtime intuition, event loop scheduling, and strict TypeScript frontend architecture.',
        lessons: [
          {
            id: 'fe-js-deep-dive',
            title: 'JavaScript Programming & DOM Manipulation',
            durationSec: 16200,
            videoUrl: VIDEOS.JS_FULL,
            summary:
              'Complete JavaScript course mastering closures, prototypes, immutable data pipelines, async/await, and browser storage.',
            objectives: [
              'Write clean functional array transformations and debounced input handlers.',
              'Prevent XSS and memory leaks when synchronizing browser state with URL/localStorage.',
              'Debug async race conditions in search-as-you-type UI flows.',
            ],
            keyTakeaways: [
              'Debounce rapid search inputs (200–300ms) to avoid hammering filters or APIs on every keystroke.',
              'Never trust unvalidated URL query params or `localStorage` JSON—wrap parsing in `try/catch`.',
              'Use `Map` and `Set` for clean O(1) lookup tables in client state.',
              'Avoid mutating arrays in place (`.sort()`, `.push()`) inside React state selectors.',
            ],
            conceptNotes: [
              {
                heading: 'Non-Mutating Sort & Filter Pipeline',
                body: 'Always clone arrays (`[...items].sort(...)`) before sorting so original state stays untouched.',
                codeSnippet: `const sorted = [...courses].sort((a, b) => b.rating - a.rating);`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Master JavaScript primitive types, reference equality, and shallow vs deep cloning.',
                'Build pure array transformation pipelines without mutating input arrays.',
                'Implement debounced search handlers with proper timer cleanup.',
                'Manage URLSearchParams cleanly to keep shareable filter state in sync.',
                'Wrap browser localStorage reads and writes in defensive try/catch schemas.',
                'Handle async fetch failures gracefully with explicit loading and retry states.',
                'Understand closures, lexical this binding, and module scope.',
                'Debug runtime state edge cases smoothly using browser DevTools.',
              ],
              16200
            ),
          },
          {
            id: 'fe-event-loop',
            title: 'Browser Event Loop, Microtasks & Render Frames',
            durationSec: 1620,
            videoUrl: VIDEOS.EVENT_LOOP,
            summary:
              'Understand how JavaScript tasks, microtasks, and the browser 60Hz render pipeline interact so animations and inputs stay snappy.',
            objectives: [
              'Predict execution order across synchronous code, Promises, `requestAnimationFrame`, and timers.',
              'Keep main-thread task chunks under 16ms to hit 60fps UI responsiveness.',
              'Avoid layout thrashing caused by interleaving DOM reads and writes.',
            ],
            keyTakeaways: [
              'Browsers only repaint between macrotasks once the call stack and microtask queue clear.',
              'Batch DOM style reads separately from DOM mutations to avoid forced synchronous reflow.',
              'A tight `while` loop blocks user clicks, scroll updates, and timer callbacks simultaneously.',
              'Use `requestAnimationFrame` for visual frame updates and Web Workers for heavy compute.',
            ],
            conceptNotes: [
              {
                heading: 'Schedule Visual Updates on Animation Frames',
                body: 'Defer non-urgent visual measurements to `requestAnimationFrame` so updates align cleanly with paint cycles.',
                codeSnippet: `let rafId = 0;
function scheduleFrame(draw: () => void) {
  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(draw);
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Trace call stack execution inside the single-threaded browser JS engine.',
                'See why long synchronous computations stall clicks, typing, and CSS animations.',
                'Follow callbacks from Web API timers and network events into task queues.',
                'Observe microtask priority draining Promise callbacks before the next paint.',
                'Coordinate smooth visual work cleanly with requestAnimationFrame.',
                'Spot forced synchronous layout thrashing in Chrome DevTools Performance traces.',
                'Yield long loops cooperatively or offload heavy parsing to Web Workers.',
                'Keep Total Blocking Time low for instant user input responsiveness.',
              ],
              1620
            ),
          },
          {
            id: 'fe-typescript-ui',
            title: 'TypeScript for Frontend Components & APIs',
            durationSec: 14400,
            videoUrl: VIDEOS.TS_FULL,
            summary:
              'Apply strict TypeScript across React components, discriminated union states, generic table/list components, and API client contracts.',
            objectives: [
              'Model variant props cleanly with discriminated unions so impossible prop combinations fail compilation.',
              'Create reusable generic components (e.g., `<DataList<T>>`) cleanly typed end to end.',
              'Eliminate implicit `any` leaks across event handlers and third-party payloads.',
            ],
            keyTakeaways: [
              'Discriminated prop unions prevent mutually exclusive props from being passed together.',
              'Type `useState<string | null>(null)` explicitly whenever initial state is null or empty.',
              'Use `as const` assertions on static config arrays to derive narrow literal union types.',
              'Keep shared domain types (`Course`, `Lesson`, `Quiz`) in a dedicated `/types` module.',
            ],
            conceptNotes: [
              {
                heading: 'Const Tuple to Literal Union',
                body: 'Derive category/sort unions directly from single-source `as const` option arrays.',
                codeSnippet: `const SORT_OPTIONS = ['popular', 'rating', 'newest'] as const;
type SortOption = (typeof SORT_OPTIONS)[number];`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Configure strict TypeScript compiler checks for frontend applications.',
                'Derive narrow literal union types cleanly from const configuration arrays.',
                'Type React component props, event handlers, and forwardRef handles accurately.',
                'Prevent mutually exclusive props using discriminated union prop types.',
                'Write generic React hooks and reusable UI list wrappers.',
                'Validate API JSON payloads with type predicates before updating component state.',
                'Eliminate unsafe type assertions (`as Foo`) on unparsed network responses.',
                'Enjoy confident instant refactoring across multi-file React codebases.',
              ],
              14400
            ),
          },
        ],
      },
      {
        id: 'fe-mod-4',
        title: 'Module 4: React, Next.js & Performance Optimization',
        description:
          'Master React state architecture, TypeScript component design, Next.js rendering boundaries, and bundle splitting.',
        lessons: [
          {
            id: 'fe-react-core',
            title: 'React Components, Hooks & State Architecture',
            durationSec: 4800,
            videoUrl: VIDEOS.REACT_BEG,
            summary:
              'Solidify React component thinking: virtual DOM reconciliation, stable `key` props, unidirectional data flow, and clean custom hooks.',
            objectives: [
              'Explain why unique stable IDs—never array indices—must be used as `key` on dynamic lists.',
              'Avoid infinite `useEffect` loops by keeping derived values out of effects and stabilizing dependencies.',
              'Lift shared state to the nearest common ancestor without prop-drilling clutter.',
            ],
            keyTakeaways: [
              'Never use array index as `key` when lists can filter, reorder, or delete items.',
              'Compute derived totals/filters directly during render rather than syncing redundant state.',
              'Reset page numbers to `1` inside filter event handlers so users never get stranded on empty pages.',
              'Extract complex stateful logic (debouncing, localStorage persistence) into focused custom hooks.',
            ],
            conceptNotes: [
              {
                heading: 'Derived Filtering Without Extra State',
                body: 'Compute filtered/sorted results directly from state with `useMemo`—no redundant `useEffect` sync.',
                codeSnippet: `const visibleCourses = useMemo(() => {
  return courses.filter((c) => c.title.toLowerCase().includes(query.toLowerCase()));
}, [courses, query]);`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Think in reusable declarative UI components driven by props and state.',
                'Understand React reconciliation and why stable unique keys prevent state mix-ups.',
                'Manage immutable object/array state updates cleanly in useState and useReducer.',
                'Eliminate redundant state synchronization by computing derived views in render.',
                'Reset pagination state cleanly inside filter transition callbacks.',
                'Compose reusable custom hooks for persistence, timers, and keyboard shortcuts.',
                'Inspect component re-renders cleanly with React DevTools Profiler.',
                'Structure clean folder boundaries between UI views, components, and state context.',
              ],
              4800
            ),
          },
          {
            id: 'fe-react-ts-apps',
            title: 'Building Typed React Applications',
            durationSec: 5400,
            videoUrl: VIDEOS.REACT_TS,
            summary:
              'Hands-on project course uniting React state, custom hooks, forms, context, and TypeScript across multi-view web interfaces.',
            objectives: [
              'Wire accessible multi-format forms (radios, checkboxes, reorderable lists) in React + TypeScript.',
              'Guard shared Context hooks (`useProgress`) with descriptive provider errors.',
              'Prevent hydration mismatches when reading `localStorage` on initial client mount.',
            ],
            keyTakeaways: [
              'Defer `localStorage`-backed UI differences until after client mount or keep SSR deterministic.',
              'Guard custom context hooks with `if (!ctx) throw new Error(...)` to remove undefined checks everywhere.',
              'Use `useCallback` on context action dispatchers so consumer effects stay stable.',
              'Validate all user inputs cleanly and surface inline accessible feedback.',
            ],
            conceptNotes: [
              {
                heading: 'Strict Context Consumer Hook',
                body: 'Wrap `useContext` in a strict helper hook so consumers always get a non-null context type.',
                codeSnippet: `export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Architect multi-route React + TypeScript applications with clear data ownership.',
                'Create strongly typed Context providers with safe fallback hydration.',
                'Build controlled inputs, multi-select facets, and reorderable quiz controls.',
                'Prevent SSR/client hydration mismatches when initializing browser storage.',
                'Handle optimistic UI feedback alongside inline error recovery.',
                'Share reusable UI primitives cleanly without duplicating validation logic.',
                'Verify strict TypeScript compilation across every route and hook.',
                'Test keyboard flows and responsive layouts across mobile and desktop screens.',
              ],
              5400
            ),
          },
          {
            id: 'fe-nextjs-performance',
            title: 'Next.js Rendering, Code Splitting & Performance',
            durationSec: 5400,
            videoUrl: VIDEOS.NEXT_FULL,
            summary:
              'Optimize Core Web Vitals (LCP, INP, CLS) in Next.js using Server Components, route-based code splitting, font optimization, and image sizing.',
            objectives: [
              'Shrink client JavaScript payloads by keeping non-interactive layout/content in Server Components.',
              'Lazy-load heavy client widgets dynamically so initial page load stays fast.',
              'Eliminate Cumulative Layout Shift (CLS) using fixed aspect ratios and `tabular-nums`.',
            ],
            keyTakeaways: [
              'Use `font-variant-numeric: tabular-nums` on timers and KPI counters so numbers never jitter.',
              'Always reserve explicit `aspect-video` / `aspect-[16/10]` containers for artwork and embeds.',
              'Preload primary display fonts cleanly with `next/font` to avoid layout shifts.',
              'Code-split heavy secondary routes/modals instead of bundling everything on page 1.',
            ],
            conceptNotes: [
              {
                heading: 'Dynamic Lazy Import for Heavy Widgets',
                body: 'Defer heavy client-only visualizations until needed so the initial catalog stays lean.',
                codeSnippet: `import dynamic from 'next/dynamic';

const AnalyticsChart = dynamic(() => import('./AnalyticsChart'), {
  loading: () => <div className="h-48 rounded-xl bg-slate-100 animate-pulse" />,
});`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Audit Largest Contentful Paint, Interaction to Next Paint, and Cumulative Layout Shift.',
                'Keep static headers, artwork, and descriptions server-rendered for minimal JS weight.',
                'Split heavy route bundles cleanly using Next.js App Router and dynamic imports.',
                'Eliminate numeric layout jitter with tabular-nums on timers and scorecards.',
                'Reserve aspect-ratio boxes on cards and video embeds to keep CLS at zero.',
                'Optimize web fonts using next/font display swap and clean fallbacks.',
                'Audit production bundle sizes with next build output logs.',
                'Ship fast, accessible, responsive web applications across low-end mobile devices.',
              ],
              5400
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-frontend-dev',
        title: 'Frontend Developer Mastery Quiz',
        description:
          'Verify mastery across semantic HTML, CSS Grid/Container Queries, WCAG accessibility, JS Event Loop, React, and Next.js performance.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-fe-1',
            type: 'multiple-choice',
            prompt: 'Why should interactive UI controls use native `<button>` elements rather than clickable `<div>` tags?',
            options: [
              { id: 'a', text: '`<button>` provides keyboard focus, Enter/Space activation, and screen-reader roles automatically' },
              { id: 'b', text: '`<div>` elements cannot accept Tailwind CSS classes' },
              { id: 'c', text: 'Browsers block `onClick` handlers on `<div>` elements' },
              { id: 'd', text: '`<button>` runs inside a separate Web Worker' },
            ],
            correctOptionId: 'a',
            explanation:
              'Native semantic buttons guarantee Tab focusability, Space/Enter support, and clear assistive technology roles.',
          },
          {
            id: 'q-fe-2',
            type: 'multi-select',
            prompt: 'Which techniques keep frontend UI smooth and bug-free? (Select all that apply)',
            options: [
              { id: 'a', text: 'Using unique stable item IDs (never array indices) as React `key` props on filterable lists' },
              { id: 'b', text: 'Disconnecting `IntersectionObserver` inside `useEffect` cleanup functions' },
              { id: 'c', text: 'Using `@container` queries when a component adapts inside varying parent slots' },
              { id: 'd', text: 'Mutating state arrays directly with `.sort()` before calling `setState`' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Stable keys, observer cleanup, and container queries prevent bugs; `.sort()` mutates arrays in place unless cloned first.',
          },
          {
            id: 'q-fe-3',
            type: 'drag-to-order',
            prompt: 'Order the steps for preventing stale empty pages when a user changes catalog search filters:',
            items: [
              { id: 'fe-3', text: 'Render the newly filtered results starting from page 1 cleanly' },
              { id: 'fe-1', text: 'User types a new search query in the filter bar' },
              { id: 'fe-2', text: 'Update query state and reset currentPage = 1 inside the same transition' },
            ],
            correctOrder: ['fe-1', 'fe-2', 'fe-3'],
            explanation:
              'Resetting `currentPage = 1` when filters update ensures users never stay stranded on an out-of-range page.',
          },
          {
            id: 'q-fe-4',
            type: 'multiple-choice',
            prompt: 'Why do numeric timers and live score counters use `font-variant-numeric: tabular-nums`?',
            options: [
              { id: 'a', text: 'All digits 0–9 share identical horizontal width so updating numbers never jitter sideways' },
              { id: 'b', text: 'It converts strings into integers automatically' },
              { id: 'c', text: 'It caches CSS files in the browser' },
              { id: 'd', text: 'It increases font weight to bold' },
            ],
            correctOptionId: 'a',
            explanation:
              'Tabular figures prevent subtle horizontal shifting every second in countdowns and progress readouts.',
          },
          {
            id: 'q-fe-5',
            type: 'multiple-choice',
            prompt: 'What happens when CSS animations animate `width` and `left` instead of `transform` and `opacity`?',
            options: [
              { id: 'a', text: 'They force expensive browser layout reflow and paint recalculations every frame' },
              { id: 'b', text: 'They run automatically on the GPU compositor' },
              { id: 'c', text: 'They disable React context providers' },
              { id: 'd', text: 'They improve Cumulative Layout Shift' },
            ],
            correctOptionId: 'a',
            explanation:
              '`transform` and `opacity` skip layout and paint passes, keeping animations silky at 60fps.',
          },
        ],
      },
    ],
};
