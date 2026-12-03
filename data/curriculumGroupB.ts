import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from './videoCatalog';

export const CURRICULUM_GROUP_B: Course[] = [
  // 5. FRONTEND DEVELOPER
  {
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
      {
        id: 'fe-mod-1',
        title: 'Module 1: HTML5 & Responsive CSS Architecture',
        description:
          'Build semantic document structures, CSS Grid & Flexbox layouts, fluid typography, and container-aware components.',
        lessons: [
          {
            id: 'fe-html-foundations',
            title: 'Semantic HTML5, Forms & Document Structure',
            durationSec: 14400,
            videoUrl: VIDEOS.HTML_FULL,
            summary:
              'Complete semantic HTML5 tutorial covering headings, landmarks, native inputs, validation attributes, tables, and responsive media.',
            objectives: [
              'Choose native HTML elements (`<button>`, `<details>`, `<dialog>`, `<nav>`) over clickable `<div>` elements.',
              'Write clean accessible forms with associated `<label>` elements and `autocomplete` hints.',
              'Ensure logical heading hierarchy and valid DOM nesting.',
            ],
            keyTakeaways: [
              'Native `<button>` elements provide Enter/Space activation, tab focus, and screen-reader roles automatically.',
              'Use `<a>` for links that change URLs and `<button>` for actions that mutate UI or submit forms.',
              'Always provide descriptive `alt` text on informative images and `alt=""` on decorative icons.',
              'Keep one clear `<h1>` per view and increment heading levels sequentially without skipping.',
            ],
            conceptNotes: [
              {
                heading: 'Native Button vs Clickable Div',
                body: 'Always prefer native `<button>` so keyboard navigation and screen-reader semantics work out of the box.',
                codeSnippet: `<button type="button" aria-expanded={open} onClick={toggle}>
  Show Module Details
</button>`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Examine why semantic HTML gives accessibility and SEO for free before writing any CSS.',
                'Configure page head metadata, titles, favicons, and responsive viewport tags.',
                'Build crisp document outlines using h1–h6 headings and section landmarks.',
                'Structure navigation menus, breadcrumb lists, and article content cleanly.',
                'Render responsive images with explicit width/height attributes to prevent CLS shifts.',
                'Author accessible forms using labels, fieldsets, legends, and native input types.',
                'Leverage native HTML interactive elements like details, summary, and dialog.',
                'Validate markup cleanly for keyboard-only and screen-reader usability.',
              ],
              14400
            ),
          },
          {
            id: 'fe-css-mastery',
            title: 'Complete CSS — Cascade, Flexbox, Grid & Animations',
            durationSec: 19800,
            videoUrl: VIDEOS.CSS_FULL,
            summary:
              'Full 5.5-hour CSS masterclass covering specificity, custom properties, box model, Flexbox alignment, CSS Grid layouts, and compositor-safe transitions.',
            objectives: [
              'Design layout systems using Flexbox for 1D rows and CSS Grid for 2D page structures.',
              'Prevent horizontal overflow across 320px mobile screens and desktop monitors.',
              'Keep animations locked to `transform` and `opacity` for smooth 60fps rendering.',
            ],
            keyTakeaways: [
              'Set `min-width: 0` on flex/grid children when truncating long titles or code blocks.',
              'Use CSS custom properties (`--surface`, `--accent`) for consistent theming.',
              'Avoid fixed pixel widths on containers; prefer `max-width` paired with percentage/flex sizing.',
              'Respect `prefers-reduced-motion: reduce` whenever adding UI transitions.',
            ],
            conceptNotes: [
              {
                heading: 'Flex & Grid Truncation Fix',
                body: 'Grid and Flex items default to `min-width: auto`, which prevents `truncate` unless `min-w-0` is set.',
                codeSnippet: `.flex-row { display: flex; align-items: center; gap: 0.75rem; }
.flex-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Untangle CSS selector specificity, cascade layers, and inheritance rules.',
                'Master margin collapsing, box-sizing: border-box, and clean spacing scales.',
                'Control typography line-height, measure (65ch), and color contrast cleanly.',
                'Build sticky toolbars, navigation headers, and centered cards with Flexbox.',
                'Compose multi-column responsive page templates cleanly with CSS Grid.',
                'Style crisp keyboard focus-visible rings without breaking mouse aesthetics.',
                'Animate micro-interactions using GPU-composited transform and opacity properties.',
                'Support reduced-motion preferences gracefully across interactive components.',
              ],
              19800
            ),
          },
          {
            id: 'fe-css-grid-queries',
            title: 'CSS Grid Tracks & Container Queries',
            durationSec: 1200,
            videoUrl: VIDEOS.CONTAINER_Q,
            summary:
              'Learn modern component-driven responsiveness using CSS Grid `auto-fit` tracks paired with `@container` queries.',
            objectives: [
              'Isolate component layouts inside `@container` blocks so cards adapt inside any sidebar or grid column.',
              'Combine `clamp()` fluid sizing with Grid `minmax()` tracks for zero-overflow cards.',
              'Replace brittle viewport-only media queries on reusable design-system widgets.',
            ],
            keyTakeaways: [
              'Media queries check the browser window; container queries measure the component wrapper width.',
              'Avoid setting `container-type: inline-size` without testing intrinsic shrinking behaviors.',
              'Pair `minmax(min(100%, 280px), 1fr)` with `auto-fit` for adaptive multi-column grids.',
              'Keep card density crisp so headers and badges stay legible at narrow container sizes.',
            ],
            conceptNotes: [
              {
                heading: 'Container-Driven Card Layout',
                body: 'Switch cards from stacked to horizontal automatically based on available parent width.',
                codeSnippet: `.card-slot { container-type: inline-size; }
@container (min-width: 460px) {
  .course-card { display: grid; grid-template-columns: 180px 1fr; }
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand why viewport media queries break when components live inside sidebars.',
                'Declare inline-size containment on reusable wrapper slots cleanly.',
                'Write @container width queries to shift card stacks to horizontal rows.',
                'Combine CSS Grid auto-fit and minmax() for fluid responsive galleries.',
                'Apply cqi container query units for proportional inner spacing and headings.',
                'Audit containment side effects on intrinsic sizing and dropdown overlays.',
                'Support clean progressive fallback layouts for older browsers.',
                'Ship modular cards that look balanced in grids, drawers, and full-bleed heroes.',
              ],
              1200
            ),
          },
        ],
      },
      {
        id: 'fe-mod-2',
        title: 'Module 2: Accessibility & Browser Standards',
        description:
          'Engineer inclusive WCAG 2.1 AA experiences alongside performant browser observers for infinite scroll and lazy media.',
        lessons: [
          {
            id: 'fe-a11y-engineering',
            title: 'Web Accessibility (a11y) — ARIA, Keyboard & Screen Readers',
            durationSec: 5400,
            videoUrl: VIDEOS.WCAG_A11Y,
            summary:
              'Full practical Web Accessibility course covering WCAG contrast ratios, keyboard tab order, ARIA roles/states, focus trapping, and live announcements.',
            objectives: [
              'Verify 4.5:1 text contrast, 44px touch targets, and crisp `:focus-visible` outlines.',
              'Implement accessible tab lists, accordions, and modal dialogs using WAI-ARIA patterns.',
              'Announce dynamic filter/save feedback politely via `aria-live="polite"`.',
            ],
            keyTakeaways: [
              'First rule of ARIA: use native HTML semantics before adding `role=` attributes.',
              'Never strip focus outlines with `outline: none` without a clear `:focus-visible` replacement.',
              'Never communicate status (pass/fail/error) using color alone—pair color with icons and text.',
              'Test complete interactive flows using only Tab, Shift+Tab, Enter, Space, and Arrow keys.',
            ],
            conceptNotes: [
              {
                heading: 'Accessible Accordion Toggle Button',
                body: 'Expose expand/collapse state clearly with `aria-expanded` and `aria-controls`.',
                codeSnippet: `<button
  type="button"
  aria-expanded={expanded}
  aria-controls={panelId}
  onClick={onToggle}
>
  {module.title}
</button>`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore how screen readers, switch controls, and keyboard-only users navigate pages.',
                'Test semantic landmarks, skip-to-content links, and logical DOM tab order.',
                'Verify WCAG AA color contrast ratios (>=4.5:1 normal text, >=3:1 large UI components).',
                'Build keyboard-friendly focus-visible styles without cluttering mouse clicks.',
                'Wire aria-expanded, aria-selected, and aria-controls on tabs and accordions.',
                'Use aria-live polite regions to announce save confirmations and filter updates.',
                'Ensure touch targets meet 44x44px comfortable spacing on mobile devices.',
                'Audit real pages using keyboard walkthroughs and accessibility inspectors.',
              ],
              5400
            ),
          },
          {
            id: 'fe-intersection-obs',
            title: 'Browser Observers — Lazy Loading & Infinite Scroll',
            durationSec: 900,
            videoUrl: VIDEOS.INTERSECTION_OBS,
            summary:
              'Replace expensive scroll-event listeners with asynchronous `IntersectionObserver` sentinels for smooth infinite scrolling and lazy rendering.',
            objectives: [
              'Configure `rootMargin` and `threshold` on `IntersectionObserver` cleanly inside React effects.',
              'Disconnect observers reliably on unmount or mode switches to eliminate memory leaks.',
              'Prevent duplicate page fetches during fast scrolling.',
            ],
            keyTakeaways: [
              '`IntersectionObserver` runs off the main scroll thread, preventing scroll-jank.',
              'Set a positive `rootMargin` (e.g., `150px`) so the next page preloads before users hit the bottom.',
              'Always return `() => observer.disconnect()` from `useEffect` cleanup functions.',
              'Give users an explicit toggle between Infinite Scroll and numbered Pagination for accessibility.',
            ],
            conceptNotes: [
              {
                heading: 'React IntersectionObserver Sentinel',
                body: 'Observe a bottom sentinel ref with `rootMargin` preloading and disconnect on cleanup.',
                codeSnippet: `useEffect(() => {
  const el = sentinelRef.current;
  if (!el || !hasMore) return;
  const obs = new IntersectionObserver(
    (entries) => { if (entries[0]?.isIntersecting) loadMore(); },
    { rootMargin: '140px' }
  );
  obs.observe(el);
  return () => obs.disconnect();
}, [hasMore, loadMore]);`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'See why raw window scroll handlers calling getBoundingClientRect cause layout thrash.',
                'Instantiate IntersectionObserver with viewport root, rootMargin, and threshold options.',
                'Observe a sentinel footer element to trigger infinite catalog loading cleanly.',
                'Pre-fetch upcoming items smoothly using positive bottom rootMargin offsets.',
                'Guard against duplicate concurrent triggers when scroll bounces near the threshold.',
                'Apply once-only reveal animations cleanly by calling observer.unobserve(entry.target).',
                'Disconnect observers properly inside React useEffect cleanup callbacks.',
                'Combine infinite scroll with an accessible pagination toggle for keyboard users.',
              ],
              900
            ),
          },
        ],
      },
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
  },

  // 6. BACKEND & DISTRIBUTED SYSTEMS ENGINEER
  {
    id: 'backend-engineer',
    title: 'Backend & Distributed Systems Engineer',
    subtitle:
      'Complete Backend roadmap: Node/Express & FastAPI Microservices, Redis Caching, Rate Limiting, Kafka Streaming, PostgreSQL MVCC & Raft.',
    description:
      'Design high-availability backend APIs and fault-tolerant distributed services. This four-module Backend & Distributed Systems roadmap guides you through Node/Express and FastAPI microservices, Redis caching, rate limiters and Apache Kafka event streaming, PostgreSQL indexing and ACID MVCC concurrency, and large-scale distributed system design with consistent hashing and Raft consensus.',
    category: 'System Design',
    level: 'Advanced',
    rating: 4.9,
    enrolledCount: 38900,
    durationMinutes: 1580,
    updatedAt: '2026-10-12',
    coverGradient: 'from-slate-900 via-amber-950 to-stone-900',
    coverAccent: '#FBBF24',
    coverMotif: 'distributed-mesh',
    instructor: {
      name: 'Marcus Sterling',
      role: 'Principal Systems Architect',
      company: 'CloudScale Infrastructure',
      bio: 'Designed multi-region event-driven payment ledgers, distributed rate limiters, and high-throughput PostgreSQL clusters.',
      initials: 'MS',
      coursesCount: 3,
      studentsCount: 49800,
    },
    modules: [
      {
        id: 'be-mod-1',
        title: 'Module 1: Backend APIs & Microservices Engineering',
        description:
          'Build resilient REST APIs and microservices in Node/Express and Python FastAPI with idempotency and health probes.',
        lessons: [
          {
            id: 'be-node-express',
            title: 'Production Node.js & Express API Architecture',
            durationSec: 16200,
            videoUrl: VIDEOS.NODE_EXPRESS,
            summary:
              'Complete Node.js and Express course covering middleware chains, authentication, validation, timeouts, graceful shutdowns, and REST contract design.',
            objectives: [
              'Enforce idempotency keys on non-idempotent POST endpoints to handle network retries safely.',
              'Implement graceful SIGTERM shutdowns so in-flight HTTP requests drain before exit.',
              'Protect APIs with schema validation, request timeouts, and centralized error handling.',
            ],
            keyTakeaways: [
              'GET, PUT, and DELETE are idempotent by HTTP design; POST mutations need explicit `Idempotency-Key` guards.',
              'Always close HTTP servers and database pools gracefully on SIGTERM.',
              'Set strict upstream timeouts and bounded retries with exponential backoff + jitter.',
              'Return consistent machine-readable error codes without exposing stack traces.',
            ],
            conceptNotes: [
              {
                heading: 'Idempotency Key Guard',
                body: 'Store completed key responses atomically so duplicate retried POST calls replay the original result.',
                codeSnippet: `const cached = await redis.get(\`idem:\${key}\`);
if (cached) return res.status(200).json(JSON.parse(cached));`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Design predictable REST resource endpoints, status codes, and pagination contracts.',
                'Separate Express HTTP controllers from domain services and database repositories.',
                'Validate request headers, params, and payloads strictly at entry middleware.',
                'Handle duplicate mobile retries safely using Idempotency-Key storage.',
                'Add JWT verification, role-based guards, and secure HTTP headers.',
                'Apply bounded timeouts and jittered backoff on downstream HTTP calls.',
                'Drain active HTTP sockets and database pools cleanly on SIGTERM.',
                'Instrument structured JSON request logs with correlation IDs.',
              ],
              16200
            ),
          },
          {
            id: 'be-fastapi-microservices',
            title: 'Microservices Architecture with FastAPI',
            durationSec: 10800,
            videoUrl: VIDEOS.FASTAPI_MICRO,
            summary:
              'Build decoupled Python microservices with FastAPI, Pydantic contracts, service boundaries, async I/O, and inter-service resilience.',
            objectives: [
              'Draw clean bounded-context service boundaries without creating distributed monoliths.',
              'Use Pydantic contracts and health endpoints (`/healthz`, `/readyz`) across services.',
              'Prevent cascading outages with circuit breakers and bulkheads.',
            ],
            keyTakeaways: [
              'Avoid synchronous chains of 5+ microservices per user click—prefer async events for side effects.',
              'Each microservice should own its private database tables—never share tables across services.',
              'Separate liveness checks (`/healthz`) from dependency readiness checks (`/readyz`).',
              'Circuit breakers fail fast when a downstream dependency is overwhelmed, aiding recovery.',
            ],
            conceptNotes: [
              {
                heading: 'Separate Liveness vs Readiness Probes',
                body: 'Liveness confirms the process loop is responsive; readiness checks database/Redis connectivity.',
                codeSnippet: `@app.get('/readyz')
async def readiness(db=Depends(get_db)):
    await db.execute('SELECT 1')
    return {'status': 'ready'}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Identify when modular monoliths beat premature microservice splits.',
                'Define strict API contracts and Pydantic data models between services.',
                'Keep each service decoupled with private database schema ownership.',
                'Implement async FastAPI workers and non-blocking connection pools.',
                'Add liveness and readiness health endpoints for orchestrators.',
                'Protect upstream services using timeouts, bulkheads, and circuit breakers.',
                'Propagate trace IDs across HTTP headers and message envelopes.',
                'Package and test multi-service deployments cleanly.',
              ],
              10800
            ),
          },
        ],
      },
      {
        id: 'be-mod-2',
        title: 'Module 2: Caching, Rate Limiting & Event Streaming',
        description:
          'Accelerate read throughput with Redis, shield APIs with distributed rate limiters, and decouple pipelines using Apache Kafka.',
        lessons: [
          {
            id: 'be-redis-caching',
            title: 'Redis In-Memory Caching, Sessions & Pub/Sub',
            durationSec: 3600,
            videoUrl: VIDEOS.REDIS_FULL,
            summary:
              'Complete Redis course covering strings, hashes, sorted sets, TTL eviction, cache-aside patterns, distributed locks, and stampede prevention.',
            objectives: [
              'Model leaderboards, session stores, and hot object caches using optimal Redis structures.',
              'Prevent cache stampedes on popular expiring keys via jittered TTLs or single-flight locks.',
              'Choose LRU/LFU eviction policies deliberately so memory stays bounded.',
            ],
            keyTakeaways: [
              'Always attach TTLs to cached items and add random jitter so keys do not expire simultaneously.',
              'Avoid thundering-herd cache stampedes by coalescing concurrent misses for the same key.',
              'Use Redis Sorted Sets (`ZADD`/`ZRANGE`) for real-time leaderboards and sliding-window timestamps.',
              'Never treat an ephemeral cache as the sole source of truth for financial data.',
            ],
            conceptNotes: [
              {
                heading: 'Jittered Cache TTL Guard',
                body: 'Add random jitter seconds to TTLs so bulk-warmed cache keys expire smoothly over time.',
                codeSnippet: `const baseTtl = 300;
const jitter = Math.floor(Math.random() * 45);
await redis.set(cacheKey, payload, 'EX', baseTtl + jitter);`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand Redis single-threaded in-memory command execution and low-latency data structures.',
                'Work with Strings, Hashes, Lists, Sets, and Sorted Sets in real backend features.',
                'Implement cache-aside and write-through caching alongside clear invalidation rules.',
                'Prevent cache stampedes and hot-key expirations using jitter and single-flight locks.',
                'Build real-time leaderboards and sliding-window counters with Sorted Sets.',
                'Configure maxmemory eviction policies (allkeys-lru, volatile-lru) safely.',
                'Broadcast real-time notifications across API nodes using Redis Pub/Sub and Streams.',
                'Avoid big-key blocking commands like KEYS * in production clusters.',
              ],
              3600
            ),
          },
          {
            id: 'be-rate-limiting',
            title: 'Distributed Rate Limiting — Token & Leaky Buckets',
            durationSec: 720,
            videoUrl: VIDEOS.RATE_LIMIT,
            summary:
              'Design accurate distributed API rate limiters with Token Bucket, Leaky Bucket, Sliding Window, and atomic Redis Lua scripts.',
            objectives: [
              'Compare Fixed Window boundary spikes vs Sliding Window Log and Token Bucket algorithms.',
              'Execute rate-limit checks atomically inside Redis Lua scripts to eliminate check-then-set races.',
              'Return standard `429 Too Many Requests` and `Retry-After` headers cleanly.',
            ],
            keyTakeaways: [
              'Fixed windows permit 2x burst spikes across minute boundaries—prefer Token Bucket or Sliding Window.',
              'Executing check-and-decrement inside a single Redis Lua script guarantees atomicity.',
              'Token Buckets allow controlled short bursts while enforcing sustained refill averages.',
              'Always return `Retry-After` and `X-RateLimit-Remaining` headers for polite clients.',
            ],
            conceptNotes: [
              {
                heading: 'Atomic Redis Sliding Counter',
                body: 'Combine Lua or MULTI/EXEC pipelines so read-and-increment never races across API servers.',
                codeSnippet: `if (count > limit) {
  res.setHeader('Retry-After', String(windowSec));
  return res.status(429).json({ error: 'Rate limit exceeded' });
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Protect API servers and databases from noisy neighbors, abuse, and retry storms.',
                'See why naive Fixed Window counters fail at boundary seconds.',
                'Trace Token Bucket capacity and steady refill-rate semantics for bursty traffic.',
                'Compare Leaky Bucket smooth egress pacing against Token Bucket bursts.',
                'Track exact request timestamps cleanly with Sliding Window logs and counters.',
                'Move rate-limit state out of process memory into shared Redis clusters.',
                'Eliminate race conditions across concurrent nodes using atomic Redis Lua scripts.',
                'Emit clear HTTP 429 responses and Retry-After backoff headers.',
              ],
              720
            ),
          },
          {
            id: 'be-kafka-streaming',
            title: 'Apache Kafka Event Streaming, Partitions & Consumers',
            durationSec: 10800,
            videoUrl: VIDEOS.KAFKA_3H,
            summary:
              'Complete 3+ hour Apache Kafka course covering brokers, topics, partitions, ordering keys, consumer groups, offsets, and idempotent consumers.',
            objectives: [
              'Scale event throughput horizontally across Kafka topic partitions and consumer groups.',
              'Preserve per-entity event ordering by hashing entity IDs (e.g., `order_id`) as partition keys.',
              'Handle at-least-once delivery safely using idempotent consumers and Dead-Letter Topics.',
            ],
            keyTakeaways: [
              'Kafka guarantees strict message ordering WITHIN a single partition—not across different partitions.',
              'Max active consumers inside one consumer group equals the number of partitions on that topic.',
              'At-least-once delivery means consumers can see duplicates—deduplicate via event IDs.',
              'Route poison messages that repeatedly fail parsing into a Dead-Letter Topic (DLT).',
            ],
            conceptNotes: [
              {
                heading: 'Ordered Partition Key Publishing',
                body: 'Pass the entity ID as the Kafka message key so all events for one user/order stay ordered.',
                codeSnippet: `await producer.send({
  topic: 'order.events',
  messages: [{ key: order.id, value: JSON.stringify(event) }],
});`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Compare durable append-only event logs in Kafka against ephemeral pub/sub queues.',
                'Understand brokers, topics, partitions, replication factors, and ISR leaders.',
                'Assign partition keys strategically to preserve per-user or per-order sequencing.',
                'Scale parallel processing dynamically with consumer groups and partition rebalancing.',
                'Manage committed offsets and replay historical event streams safely.',
                'Choose producer acks=all for zero-data-loss durability on critical events.',
                'Make downstream consumers idempotent under at-least-once redelivery.',
                'Isolate poison pills cleanly using retry topics and Dead-Letter Queues.',
              ],
              10800
            ),
          },
        ],
      },
      {
        id: 'be-mod-3',
        title: 'Module 3: Relational Database Internals & Performance',
        description:
          'Master PostgreSQL B-Tree composite indexes, query execution plans, ACID isolation levels, and MVCC snapshots.',
        lessons: [
          {
            id: 'be-postgres-indexing',
            title: 'PostgreSQL B-Tree Indexes & Composite Keys',
            durationSec: 1080,
            videoUrl: VIDEOS.PG_INDEXING,
            summary:
              'Deep dive into how PostgreSQL builds B-Tree indexes, leftmost-prefix rules on composite keys, and `EXPLAIN ANALYZE` query tuning.',
            objectives: [
              'Order composite index columns cleanly: equality predicates first, range columns second.',
              'Read `EXPLAIN (ANALYZE, BUFFERS)` to spot sequential scans vs index-only scans.',
              'Avoid write-amplification bloat by pruning redundant indexes.',
            ],
            keyTakeaways: [
              'An index on `(tenant_id, created_at)` serves `tenant_id = ?`, but NOT `created_at > ?` alone.',
              'Keep expressions off indexed columns (`created_at >= ...`, not `DATE(created_at) = ...`).',
              'Each extra index speeds reads slightly while slowing every `INSERT`, `UPDATE`, and `DELETE`.',
              'Use partial indexes (`WHERE status = "pending"`) to index tiny active slices efficiently.',
            ],
            conceptNotes: [
              {
                heading: 'Equality-First Composite & Partial Index',
                body: 'Put equality filter columns before range columns and keep partial indexes compact.',
                codeSnippet: `CREATE INDEX CONCURRENTLY idx_jobs_pending
ON jobs (tenant_id, scheduled_at)
WHERE status = 'pending';`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'See why unordered heap pages force full sequential scans without an index.',
                'Trace B-Tree root, branch, and leaf page traversal in logarithmic hops.',
                'Understand leftmost-prefix matching on multi-column composite indexes.',
                'Order equality columns ahead of inequality or sorting columns.',
                'Achieve ultra-fast index-only scans by covering selected columns cleanly.',
                'Inspect real query plans with EXPLAIN (ANALYZE, BUFFERS).',
                'Balance read latency gains against write-path index maintenance overhead.',
                'Create production indexes safely without locking tables using CONCURRENTLY.',
              ],
              1080
            ),
          },
          {
            id: 'be-acid-mvcc',
            title: 'ACID Transactions, Locks & MVCC Snapshots',
            durationSec: 1500,
            videoUrl: VIDEOS.ACID_MVCC,
            summary:
              'Explore PostgreSQL Multi-Version Concurrency Control (MVCC), row tuple versions, deadlocks, and transaction isolation levels.',
            objectives: [
              'Explain why PostgreSQL readers never block writers and writers never block readers under MVCC.',
              'Prevent deadlocks by locking rows in a consistent canonical order across transactions.',
              'Diagnose vacuum bloat caused by long-running idle-in-transaction connections.',
            ],
            keyTakeaways: [
              'MVCC keeps multiple row tuple snapshots so concurrent readers see consistent point-in-time views.',
              'Always acquire locks in sorted ID order to eliminate AB-BA deadlocks cleanly.',
              'Never hold database transactions open across slow external HTTP API calls.',
              'Keep transactions short and focused so `VACUUM` can reclaim dead row versions promptly.',
            ],
            conceptNotes: [
              {
                heading: 'Canonical Lock Ordering to Prevent Deadlocks',
                body: 'Sort account IDs before locking rows so concurrent transfers never deadlock.',
                codeSnippet: `SELECT id, balance FROM accounts
WHERE id IN ($1, $2)
ORDER BY id ASC
FOR UPDATE;`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Review ACID guarantees across concurrent high-throughput database workloads.',
                'Trace how MVCC assigns transaction IDs (xmin/xmax) to row versions.',
                'See why snapshots let analytics read safely while OLTP writes continue.',
                'Compare Read Committed per-statement snapshots vs Repeatable Read transaction snapshots.',
                'Spot lost updates and write skew anomalies and fix them cleanly.',
                'Prevent AB-BA deadlocks by ordering locked primary keys consistently.',
                'Understand why holding transactions open during external HTTP calls exhausts pools.',
                'Keep WAL, autovacuum, and connection pools healthy under heavy write load.',
              ],
              1500
            ),
          },
        ],
      },
      {
        id: 'be-mod-4',
        title: 'Module 4: Distributed Consensus, Sharding & System Design',
        description:
          'Architect horizontally sharded storage, consistent hash rings, and Raft-replicated fault-tolerant clusters.',
        lessons: [
          {
            id: 'be-system-design',
            title: 'Large-Scale System Design — Load Balancers & CDNs',
            durationSec: 7200,
            videoUrl: VIDEOS.SYS_DESIGN,
            summary:
              'System design architecture blueprint covering Layer-4 vs Layer-7 load balancing, DNS routing, replication topologies, sharding, and backpressure.',
            objectives: [
              'Design fault-tolerant multi-AZ architectures eliminating single points of failure.',
              'Evaluate tradeoffs between synchronous vs asynchronous replication lag.',
              'Apply backpressure, load shedding, and graceful degradation under traffic spikes.',
            ],
            keyTakeaways: [
              'Load shedding (returning 503 early) saves overwhelmed services from cascading collapse.',
              'Asynchronous DB replicas improve read scale and availability at the cost of stale reads.',
              'Read-your-own-writes consistency routes immediate user reads back to the primary.',
              'Avoid premature sharding—exhaust indexing, caching, and read replicas first.',
            ],
            conceptNotes: [
              {
                heading: 'CAP Theorem Practical Tradeoff',
                body: 'Network partitions (P) are inevitable in distributed systems—choose Consistency (CP) for ledgers or Availability (AP) for feeds.',
                codeSnippet: `// CP Systems (ZooKeeper / etcd / Raft): reject writes on minority partition
// AP Systems (Dynamo / Cassandra): accept writes & reconcile via vector clocks / LWW`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Translate product SLAs into requests-per-second, bandwidth, and storage budgets.',
                'Route global users cleanly via Geo-DNS, Anycast edges, and Layer-7 load balancers.',
                'Handle sticky vs stateless sessions across auto-scaling compute pools.',
                'Mitigate replication lag issues with read-your-own-writes routing hints.',
                'Design horizontal sharding keys that avoid hot celebrity partitions.',
                'Protect overloaded clusters using graceful degradation and load shedding.',
                'Plan multi-region disaster recovery with clear RPO and RTO targets.',
                'Walk through end-to-end architecture reviews systematically.',
              ],
              7200
            ),
          },
          {
            id: 'be-consistent-hashing',
            title: 'Consistent Hashing & Shard Rebalancing',
            durationSec: 1080,
            videoUrl: VIDEOS.CONSISTENT_HASH,
            summary:
              'Understand why modulo `hash(k) % N` fails when cache/shard nodes scale, and how consistent hash rings with virtual nodes solve rebalancing.',
            objectives: [
              'Contrast modulo hashing vs consistent hash rings during node additions and failures.',
              'Use virtual nodes (vnodes) to eliminate uneven key skew across physical servers.',
              'Identify and mitigate hot-key partitions using key salting or local L1 caching.',
            ],
            keyTakeaways: [
              'Adding 1 node to `hash % N` remaps nearly 100% of keys; consistent hashing moves only ~1/N.',
              'Virtual nodes scatter multiple tokens per physical server around the ring for balanced load.',
              'Consistent hashing works identically for distributed Redis caches and sharded databases.',
              'Combine hash rings with bounded replication to survive sudden node losses.',
            ],
            conceptNotes: [
              {
                heading: 'Virtual Nodes on a Hash Ring',
                body: 'Map each physical server to 100+ virtual ring tokens to minimize variance.',
                codeSnippet: `for (let v = 0; v < VIRTUAL_NODES; v++) {
  const token = hash32(\`\${serverId}#\${v}\`);
  ring.push({ token, serverId });
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Watch modulo hashing (`hash(key) % N`) trigger catastrophic cache misses when N changes.',
                'Place both cache nodes and object keys onto a circular 32-bit hash ring.',
                'Route each key clockwise to the next available node token on the ring.',
                'Verify that adding or dropping a node moves only K/N keys.',
                'Spot uneven partition arcs when only a few physical nodes exist.',
                'Smooth load variance dramatically by assigning virtual nodes per server.',
                'Weight stronger hardware with proportionally more virtual tokens.',
                'Handle hot celebrity keys gracefully using local caching or key salting.',
              ],
              1080
            ),
          },
          {
            id: 'be-raft-consensus',
            title: 'Raft Distributed Consensus & Leader Election',
            durationSec: 1080,
            videoUrl: VIDEOS.RAFT_DIST,
            summary:
              'Deep dive into Raft consensus: terms, randomized election timeouts, AppendEntries log replication, majority quorums, and split-brain safety.',
            objectives: [
              'Trace Leader Election, Term numbers, and why majority quorum `(N/2 + 1)` prevents split-brain.',
              'Explain how Raft commits log entries safely before applying state machine transitions.',
              'Understand why 3- or 5-node clusters tolerate 1 or 2 node crashes cleanly.',
            ],
            keyTakeaways: [
              'Only one leader can win a majority vote in any given election term—split-brain is impossible.',
              'Randomized election timeouts break tie votes quickly without manual intervention.',
              'A cluster of `2f + 1` nodes tolerates `f` failures (`5` nodes survive `2` crashes).',
              'Use linearizable reads (leader lease/quorum check) when stale reads are unacceptable.',
            ],
            conceptNotes: [
              {
                heading: 'Raft Majority Quorum Formula',
                body: 'Quorum overlaps ensure any newly elected leader holds every previously committed log entry.',
                codeSnippet: `function hasQuorum(acks: number, clusterSize: number): boolean {
  return acks >= Math.floor(clusterSize / 2) + 1;
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Define replicated state machines and why primary-backup failover risks split-brain.',
                'Introduce Raft node roles: Leader, Follower, and Candidate.',
                'Break split votes rapidly using randomized follower election timeouts.',
                'Guarantee at most one elected leader per term via majority quorums.',
                'Replicate client writes via AppendEntries RPCs before advancing commitIndex.',
                'Handle stale deposed leaders safely via monotonically increasing term checks.',
                'Verify safety during network partitions with minority vs majority sides.',
                'See Raft powering etcd, Kubernetes control planes, and distributed KV stores.',
              ],
              1080
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-backend-engineer',
        title: 'Backend & Distributed Systems Quiz',
        description:
          'Verify mastery across REST idempotency, Redis caching, rate limiting, Kafka partitions, PostgreSQL MVCC, consistent hashing, and Raft.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-be-1',
            type: 'multiple-choice',
            prompt: 'Why does consistent hashing use virtual nodes (vnodes) around the hash ring?',
            options: [
              { id: 'a', text: 'To distribute key ownership evenly across servers and shrink variance during node changes' },
              { id: 'b', text: 'To avoid using TCP sockets between services' },
              { id: 'c', text: 'To disable replication across availability zones' },
              { id: 'd', text: 'To turn SQL queries into JSON' },
            ],
            correctOptionId: 'a',
            explanation:
              'Assigning many virtual tokens per physical server prevents uneven slice sizes and smooths rebalancing.',
          },
          {
            id: 'q-be-2',
            type: 'multi-select',
            prompt: 'Which mechanisms protect distributed backends from race conditions and overload? (Select all that apply)',
            options: [
              { id: 'a', text: 'Executing Redis rate-limit check-and-decrement atomically inside a Lua script' },
              { id: 'b', text: 'Acquiring database row locks in consistent sorted ID order to prevent deadlocks' },
              { id: 'c', text: 'Making Kafka consumers idempotent against at-least-once duplicate deliveries' },
              { id: 'd', text: 'Using a single fixed-minute counter without window overlap to block all bursts' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Atomic Lua rate checks, canonical lock order, and idempotent consumers prevent races and duplicates; fixed windows allow 2x boundary bursts.',
          },
          {
            id: 'q-be-3',
            type: 'drag-to-order',
            prompt: 'Order the Raft consensus write lifecycle from client request to committed state:',
            items: [
              { id: 'be-3', text: 'Leader commits entry once majority quorum acks and responds to client' },
              { id: 'be-1', text: 'Client sends mutation command to the active Raft Leader' },
              { id: 'be-2', text: 'Leader appends locally and replicates AppendEntries to Followers' },
            ],
            correctOrder: ['be-1', 'be-2', 'be-3'],
            explanation:
              'Leaders append locally, replicate to followers, and commit strictly after receiving a majority quorum.',
          },
          {
            id: 'q-be-4',
            type: 'multiple-choice',
            prompt: 'What is the maximum number of active consumers inside ONE Kafka consumer group for a 6-partition topic?',
            options: [
              { id: 'a', text: '6 active consumers (1 partition per consumer; extras sit idle as standbys)' },
              { id: 'b', text: '1 consumer total across the entire cluster' },
              { id: 'c', text: 'Unlimited concurrent consumers sharing the same partition simultaneously' },
              { id: 'd', text: '12 consumers doubled automatically' },
            ],
            correctOptionId: 'a',
            explanation:
              'Each partition is assigned to at most one consumer within a single consumer group at a time.',
          },
          {
            id: 'q-be-5',
            type: 'multiple-choice',
            prompt: 'Which columns come first in a composite PostgreSQL B-Tree index for `WHERE tenant_id = $1 AND created_at > $2`?',
            options: [
              { id: 'a', text: '`(tenant_id, created_at)` — equality predicate first, range predicate second' },
              { id: 'b', text: '`(created_at, tenant_id)` — range column first always' },
              { id: 'c', text: 'Index order never affects B-Tree scans' },
              { id: 'd', text: 'Only booleans can be indexed in PostgreSQL' },
            ],
            correctOptionId: 'a',
            explanation:
              'Putting equality columns first keeps matching rows contiguous so the range scan scans one tight slice.',
          },
        ],
      },
    ],
  },

  // 7. CLOUD & DEVOPS ENGINEER
  {
    id: 'cloud-devops-engineer',
    title: 'Cloud & DevOps Engineer',
    subtitle:
      'Complete Cloud & DevOps roadmap: Linux & Git, Docker & Compose, Kubernetes Orchestration, AWS Cloud, Terraform IaC & GitHub Actions CI/CD.',
    description:
      'Master modern cloud infrastructure, containers, and automated delivery pipelines. This four-module Cloud & DevOps Engineer roadmap takes you from Linux administration and DevOps workflows through production Docker containers, Kubernetes orchestration, AWS Cloud architecture, Terraform Infrastructure as Code, and GitHub Actions CI/CD.',
    category: 'System Design',
    level: 'Intermediate',
    rating: 4.9,
    enrolledCount: 41600,
    durationMinutes: 2790,
    updatedAt: '2026-10-21',
    coverGradient: 'from-cyan-950 via-slate-900 to-emerald-950',
    coverAccent: '#22D3EE',
    coverMotif: 'container-cluster',
    instructor: {
      name: 'Carlos Mendez',
      role: 'Principal Platform & SRE Lead',
      company: 'KubeGrid Cloud',
      bio: 'Operated multi-cluster Kubernetes infrastructure, Terraform landing zones, and zero-downtime GitOps CI/CD pipelines.',
      initials: 'CM',
      coursesCount: 3,
      studentsCount: 54700,
    },
    modules: [
      {
        id: 'devops-mod-1',
        title: 'Module 1: Linux Systems, Git & DevOps Culture',
        description:
          'Operate Linux servers reliably, collaborate with Git workflows, and apply core SRE & DevOps delivery practices.',
        lessons: [
          {
            id: 'devops-linux-admin',
            title: 'Linux Administration, File Permissions & Networking',
            durationSec: 18000,
            videoUrl: VIDEOS.LINUX_FULL,
            summary:
              'Full 5+ hour Linux engineering course covering shells, systemd services, networking diagnostics, storage, users, and Bash automation.',
            objectives: [
              'Diagnose port bindings, DNS resolution, disk usage (`df -h`, `du`), and systemd logs cleanly.',
              'Manage SSH keys, sudoers, and least-privilege file permissions safely.',
              'Automate operational checks with idempotent shell scripts.',
            ],
            keyTakeaways: [
              'Check `df -ih` (inodes) alongside `df -h` (bytes) when disks report "no space left".',
              'Use `ss -tulpn` and `dig` / `curl -v` to isolate network vs application failures quickly.',
              'Run services under dedicated non-root system accounts managed by `systemd`.',
              'Enable `set -euo pipefail` in automation scripts so silent failures never continue blindly.',
            ],
            conceptNotes: [
              {
                heading: 'Rapid Linux Incident Triage Checklist',
                body: 'Inspect CPU/memory, disk capacity, open sockets, and service journal logs systematically.',
                codeSnippet: `uptime && free -h
df -h && ss -tulpn
journalctl -u api.service -n 50 --no-pager`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore Linux kernel process scheduling, namespaces, and virtual filesystems.',
                'Manage users, groups, sudo policies, and hardened SSH configurations.',
                'Inspect network interfaces, routing tables, DNS lookups, and firewall ports.',
                'Analyze CPU, memory, and disk I/O bottlenecks with top, vmstat, and iostat.',
                'Configure systemd unit files with automatic restart policies and resource limits.',
                'Read structured logs smoothly with journalctl and text-processing pipelines.',
                'Write reliable shell scripts protected by strict bash error flags.',
                'Automate routine maintenance cleanly with cron and systemd timers.',
              ],
              18000
            ),
          },
          {
            id: 'devops-git-workflows',
            title: 'Git Version Control & Team Release Branching',
            durationSec: 3600,
            videoUrl: VIDEOS.GIT_CRASH,
            summary:
              'Master Git workflows for DevOps teams: trunk-based releases, protected branches, semantic tags, and pull request automation.',
            objectives: [
              'Enforce protected `main` branches requiring green CI checks and peer review.',
              'Tag immutable release commits cleanly for traceable rollbacks.',
              'Keep secrets out of Git history with `.gitignore` and pre-commit checks.',
            ],
            keyTakeaways: [
              'Short-lived branches merged daily into `main` eliminate painful long-lived merge conflicts.',
              'Never commit `.env`, `.pem` keys, or cloud credentials—once pushed, consider them compromised.',
              'Tag releases (`v1.4.2`) so container images map 1:1 to exact Git commit SHAs.',
              'Use GitOps pull requests as the audit log for every infrastructure change.',
            ],
            conceptNotes: [
              {
                heading: 'Tagging Container Builds by Commit SHA',
                body: 'Avoid floating `:latest` tags in production—tag images with immutable commit hashes.',
                codeSnippet: `GIT_SHA=$(git rev-parse --short HEAD)
docker build -t ghcr.io/org/api:\${GIT_SHA} .`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Compare trunk-based development against long-lived release branches.',
                'Configure branch protection rules and required status checks on GitHub.',
                'Create clean atomic commits and squash noisy work-in-progress history.',
                'Tag production releases semantically and link changelogs cleanly.',
                'Prevent secret leaks early with .gitignore rules and secret scanning.',
                'Trace regressions cleanly with git bisect across commit ranges.',
                'Use pull requests to gate infrastructure-as-code plans before apply.',
                'Coordinate rapid, safe rollbacks by reverting commits cleanly.',
              ],
              3600
            ),
          },
          {
            id: 'devops-principles',
            title: 'DevOps Lifecycle, Deployment Strategies & Telemetry',
            durationSec: 7200,
            videoUrl: VIDEOS.DEVOPS_BEG,
            summary:
              'Complete DevOps engineering course covering rolling updates, blue/green deployments, canary rollouts, autoscaling, and APM metrics.',
            objectives: [
              'Contrast rolling, blue/green, and canary deployments for zero-downtime releases.',
              'Define Golden Signals (Latency, Traffic, Errors, Saturation) for actionable alerting.',
              'Decouple deployments from feature launches using feature flags.',
            ],
            keyTakeaways: [
              'Blue/green keeps two identical environments ready for instant DNS/load-balancer rollback.',
              'Canary deployments route 1–5% of traffic first to catch error spikes before 100% rollout.',
              'Alert on user-impacting SLO error budgets rather than noisy CPU spikes.',
              'Automated rollbacks protect uptime whenever health checks or p99 error rates breach thresholds.',
            ],
            conceptNotes: [
              {
                heading: 'Deployment Strategy Tradeoffs',
                body: 'Pick Rolling for cost efficiency, Blue/Green for instant rollback, or Canary for progressive verification.',
                codeSnippet: `# Canary rollout flow:
# 1. Deploy v2 alongside v1 -> route 5% traffic
# 2. Monitor 5xx error rate & p99 latency for 10m
# 3. Promote 25% -> 100% or instant abort back to v1`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand how DevOps unites development velocity with operational reliability.',
                'Compare in-place restarts against zero-downtime rolling deployments.',
                'Walk through Blue/Green infrastructure swaps and database migration compatibility.',
                'Minimize blast radius with progressive Canary traffic shifting.',
                'Measure the four Golden Signals: latency, traffic, errors, and saturation.',
                'Configure horizontal autoscaling safely using target CPU and queue-depth metrics.',
                'Write blameless postmortems focused on systemic safeguards and automated checks.',
                'Connect telemetry alerts directly to actionable runbooks.',
              ],
              7200
            ),
          },
        ],
      },
      {
        id: 'devops-mod-2',
        title: 'Module 2: Containers & Multi-Service Docker',
        description:
          'Build secure multi-stage Docker images and orchestrate local multi-container stacks cleanly.',
        lessons: [
          {
            id: 'devops-docker-full',
            title: 'Docker Images, Volumes, Networks & Multi-Stage Builds',
            durationSec: 10800,
            videoUrl: VIDEOS.DOCKER_3H,
            summary:
              'TechWorld with Nana complete 3-hour Docker course: containers, registries, layer caching, volumes, bridge networks, and multi-stage builds.',
            objectives: [
              'Author lean, non-root multi-stage Dockerfiles for compiled and Node/Python apps.',
              'Persist stateful database files cleanly across container upgrades using named volumes.',
              'Debug running containers via `docker logs`, `docker exec`, and healthcheck states.',
            ],
            keyTakeaways: [
              'Containers are ephemeral—persist database state strictly in volumes or managed services.',
              'Multi-stage builds eliminate compilers, SDKs, and build secrets from production runtime images.',
              'Never bake `.env` files into `COPY . .`—always exclude them via `.dockerignore`.',
              'Pin exact image digests or minor version tags (`node:20.18-alpine`) for reproducible builds.',
            ],
            conceptNotes: [
              {
                heading: 'Hardened Production Dockerfile',
                body: 'Drop privileges with `USER`, set healthchecks, and minimize image surface area.',
                codeSnippet: `FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY src/ ./src/
RUN useradd -m appuser && chown -R appuser /app
USER appuser
HEALTHCHECK --interval=30s --timeout=3s CMD curl -f http://localhost:8000/healthz || exit 1
CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Demystify Docker images, containers, registries, and Linux kernel isolation.',
                'Run, stop, inspect, and tail logs on containerized services.',
                'Understand image layers, copy-on-write storage, and build cache invalidation.',
                'Write crisp Dockerfiles with .dockerignore and dependency-first layering.',
                'Cut image sizes up to 80% using multi-stage builder and distroless/alpine targets.',
                'Attach persistent named volumes and bind mounts for data and local dev.',
                'Connect multi-container apps over custom Docker DNS bridge networks.',
                'Push verified, vulnerability-scanned images to private container registries.',
              ],
              10800
            ),
          },
          {
            id: 'devops-docker-compose',
            title: 'Multi-Container Stacks with Docker Compose',
            durationSec: 2100,
            videoUrl: VIDEOS.DOCKER_COMPOSE,
            summary:
              'Define reproducible multi-service application stacks (web + API + PostgreSQL + Redis) declaratively with Docker Compose and health checks.',
            objectives: [
              'Wire service discovery by container service name (`postgres:5432`, `redis:6379`).',
              'Gate API startup on real database readiness using `depends_on` + `condition: service_healthy`.',
              'Manage local environment variables and persistent volumes cleanly.',
            ],
            keyTakeaways: [
              '`depends_on` alone only waits for container start—pair with `healthcheck` + `service_healthy`.',
              'Containers on the same Compose network resolve each other directly by service name.',
              'Keep local development compose overrides separate from production deployment manifests.',
              'Set memory limits and restart policies so crashing workers recover cleanly.',
            ],
            conceptNotes: [
              {
                heading: 'Health-Gated Docker Compose Service',
                body: 'Wait until PostgreSQL actually accepts queries before starting the API server.',
                codeSnippet: `services:
  db:
    image: postgres:16-alpine
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 5
  api:
    build: .
    depends_on:
      db:
        condition: service_healthy`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Replace fragile long docker run commands with declarative compose.yaml files.',
                'Define web, API, PostgreSQL, and Redis services cleanly in one stack.',
                'Use Docker Compose internal DNS to connect services by hostname.',
                'Configure pg_isready healthchecks with condition: service_healthy.',
                'Mount named volumes for persistent local databases and source hot-reloading.',
                'Inject configuration safely via env_file without committing production secrets.',
                'Inspect aggregated service logs and tear down clean test environments.',
                'Bridge local Compose workflows cleanly into Kubernetes manifests.',
              ],
              2100
            ),
          },
        ],
      },
      {
        id: 'devops-mod-3',
        title: 'Module 3: Kubernetes Orchestration & Cluster Operations',
        description:
          'Run resilient distributed workloads on Kubernetes using Pods, Deployments, Services, Ingress, ConfigMaps, and Probes.',
        lessons: [
          {
            id: 'devops-k8s-full',
            title: 'Kubernetes Architecture — Pods, Services, Ingress & Helm',
            durationSec: 14400,
            videoUrl: VIDEOS.K8S_4H,
            summary:
              'TechWorld with Nana complete 4-hour Kubernetes course covering control plane nodes, Pods, Deployments, Services, Ingress routing, ConfigMaps, Secrets, and StatefulSets.',
            objectives: [
              'Distinguish Pods, ReplicaSets, Deployments, Services, and Ingress controllers.',
              'Inject non-sensitive config via ConfigMaps and credentials cleanly via Secrets/external vaults.',
              'Configure rolling-update `maxUnavailable` and `readinessProbe` for zero-downtime rollouts.',
            ],
            keyTakeaways: [
              'Never treat individual Pods as durable—declare `Deployments` so crashed Pods auto-reschedule.',
              'Set `readinessProbe` (gates Service traffic) separately from `livenessProbe` (triggers Pod restart).',
              'Always specify CPU/memory `requests` and `limits` so noisy Pods cannot starve nodes.',
              'Remember Kubernetes `Secrets` are base64-encoded by default—encrypt etcd at rest or use KMS.',
            ],
            conceptNotes: [
              {
                heading: 'Zero-Downtime Deployment Probes & Resources',
                body: 'Pair `readinessProbe` with `resources` and `PodDisruptionBudget` to eliminate dropped requests.',
                codeSnippet: `readinessProbe:
  httpGet: { path: /readyz, port: 8080 }
  initialDelaySeconds: 5
  periodSeconds: 5
resources:
  requests: { cpu: "100m", memory: "128Mi" }
  limits: { cpu: "500m", memory: "512Mi" }`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore Kubernetes Control Plane components: API Server, etcd, Scheduler, and Controller Manager.',
                'Trace kubelet and container runtime execution on Worker Nodes.',
                'Write declarative YAML manifests for Pods, ReplicaSets, and Deployments.',
                'Expose internal and external endpoints via ClusterIP, LoadBalancer, and Ingress.',
                'Separate environment config and credentials using ConfigMaps and Secrets.',
                'Configure liveness, readiness, and startup probes for safe zero-downtime rollouts.',
                'Manage stateful workloads with PersistentVolumeClaims and StatefulSets.',
                'Package multi-environment manifests cleanly with Helm charts and namespaces.',
              ],
              14400
            ),
          },
          {
            id: 'devops-docker-k8s-lab',
            title: 'End-to-End Docker & Kubernetes Production Lab',
            durationSec: 7200,
            videoUrl: VIDEOS.DOCKER_K8S,
            summary:
              'Practical hands-on lab taking containerized applications from local builds through Kubernetes cluster scheduling, scaling, and rolling upgrades.',
            objectives: [
              'Deploy multi-replica stateless services with Horizontal Pod Autoscaler (HPA) rules.',
              'Inspect CrashLoopBackOff, ImagePullBackOff, and Pending Pod events with `kubectl describe`.',
              'Execute safe rollouts and instant `kubectl rollout undo` recovery.',
            ],
            keyTakeaways: [
              '`kubectl describe pod` and `kubectl logs --previous` immediately reveal CrashLoopBackOff root causes.',
              'Ensure database schema migrations stay backward-compatible during rolling pod updates.',
              'Horizontal Pod Autoscalers rely on accurate `resources.requests` to compute utilization.',
              'Practice rollback drills before real production outages occur.',
            ],
            conceptNotes: [
              {
                heading: 'Essential Kubectl Debugging Commands',
                body: 'Inspect Pod scheduling events and previous crashed container logs rapidly.',
                codeSnippet: `kubectl get pods -A
kubectl describe pod api-7f9b8c -n prod
kubectl logs api-7f9b8c -n prod --previous
kubectl rollout undo deployment/api -n prod`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Package an API and frontend cleanly into versioned container images.',
                'Spin up a local Kubernetes cluster and verify kubectl context safety.',
                'Apply Deployment and Service manifests declaratively.',
                'Debug ImagePullBackOff, OOMKilled, and CrashLoopBackOff failures systematically.',
                'Scale replica counts dynamically using Horizontal Pod Autoscaling.',
                'Perform a live rolling image upgrade while monitoring zero-drop HTTP checks.',
                'Trigger an intentional bad release and execute kubectl rollout undo.',
                'Harden namespaces using RBAC roles and network policies.',
              ],
              7200
            ),
          },
        ],
      },
      {
        id: 'devops-mod-4',
        title: 'Module 4: AWS Cloud, Terraform IaC & CI/CD Pipelines',
        description:
          'Architect secure cloud environments on AWS, codify infrastructure in Terraform, and automate CI/CD with GitHub Actions.',
        lessons: [
          {
            id: 'devops-aws-cloud',
            title: 'AWS Cloud Practitioner — IAM, VPC, EC2, S3 & Serverless',
            durationSec: 25200,
            videoUrl: VIDEOS.AWS_CCP,
            summary:
              'Comprehensive AWS Cloud certification course covering IAM least privilege, VPC subnets/routing, EC2, S3 object storage, RDS, Lambda, and cloud cost governance.',
            objectives: [
              'Design least-privilege IAM roles and policies instead of long-lived root/admin keys.',
              'Isolate public load balancers from private database subnets inside custom VPCs.',
              'Select compute and storage tiers (EC2, ECS/EKS, Lambda, S3, RDS) cleanly by workload.',
            ],
            keyTakeaways: [
              'Never use the AWS root account for daily work—enable MFA and delegate short-lived IAM roles.',
              'Keep databases and internal workers in private VPC subnets with zero public IP assignment.',
              'Block public S3 bucket access by default and serve private objects via signed URLs or CloudFront.',
              'Set CloudWatch billing alarms and tag resources by team/environment for cost control.',
            ],
            conceptNotes: [
              {
                heading: 'Least-Privilege S3 Read IAM Policy',
                body: 'Scope permissions to explicit actions and bucket ARNs rather than `*` wildcards.',
                codeSnippet: `{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject"],
    "Resource": "arn:aws:s3:::kestrel-course-assets/*"
  }]
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand AWS global infrastructure: Regions, Availability Zones, and Edge Locations.',
                'Secure cloud accounts with IAM users, groups, roles, MFA, and least-privilege policies.',
                'Architect VPC networking: CIDR blocks, public/private subnets, NAT gateways, and Security Groups.',
                'Provision scalable compute across EC2 Auto Scaling Groups, Containers, and AWS Lambda.',
                'Store durable unstructured files cleanly in S3 with lifecycle rules and encryption.',
                'Manage relational databases with Multi-AZ RDS and automated point-in-time backups.',
                'Monitor applications and billing thresholds using CloudWatch and CloudTrail audits.',
                'Apply Well-Architected best practices across security, reliability, and cost.',
              ],
              25200
            ),
          },
          {
            id: 'devops-terraform-iac',
            title: 'Terraform Infrastructure as Code & Remote State',
            durationSec: 9000,
            videoUrl: VIDEOS.TERRAFORM_FULL,
            summary:
              'Complete Terraform IaC course: HCL resources, remote encrypted state locking, reusable modules, `terraform plan` safety, and multi-environment drift prevention.',
            objectives: [
              'Store Terraform state remotely with state locking instead of local laptop files.',
              'Review `terraform plan` diffs carefully to catch destructive replacements before `apply`.',
              'Compose reusable Terraform modules cleanly across dev, staging, and production.',
            ],
            keyTakeaways: [
              'Never commit `terraform.tfstate` to Git—it often contains sensitive credentials and secrets.',
              'Use remote state backends with locking so two engineers never corrupt state concurrently.',
              'Watch for `-/+ destroy and then create replacement` in `terraform plan` on stateful databases.',
              'Use `prevent_destroy` lifecycle rules on production databases and S3 buckets.',
            ],
            conceptNotes: [
              {
                heading: 'Protected Stateful Resource Lifecycle',
                body: 'Guard production storage against accidental deletion in Terraform HCL.',
                codeSnippet: `resource "aws_db_instance" "primary" {
  identifier = "kestrel-prod-db"
  engine     = "postgres"
  lifecycle {
    prevent_destroy = true
  }
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand declarative Infrastructure as Code vs brittle manual console clicks.',
                'Write HCL providers, resources, data sources, input variables, and outputs.',
                'Inspect Terraform dependency graphs and state-tracking mechanics.',
                'Configure encrypted remote backends with state locking for team collaboration.',
                'Read terraform plan diffs carefully to avoid accidental database replacements.',
                'Refactor repeated VPC and cluster blocks into clean versioned modules.',
                'Manage dev, staging, and prod cleanly with isolated state files.',
                'Run automated plan checks inside pull request CI workflows.',
              ],
              9000
            ),
          },
          {
            id: 'devops-github-actions',
            title: 'Automated CI/CD Pipelines with GitHub Actions',
            durationSec: 14400,
            videoUrl: VIDEOS.GH_ACTIONS,
            summary:
              'Complete GitHub Actions certification course covering YAML workflows, matrix testing, caching, OIDC keyless cloud auth, and protected production deployments.',
            objectives: [
              'Build fast CI workflows running lint, typecheck, unit tests, and container builds in parallel.',
              'Authenticate to AWS/GCP cleanly using short-lived OIDC tokens rather than static secrets.',
              'Gate production deployments behind manual environment approvals and pinned action SHAs.',
            ],
            keyTakeaways: [
              'Pin third-party GitHub Actions to full commit SHAs (not mutable `@v4` tags) for supply-chain safety.',
              'Use OIDC federation instead of copying long-lived IAM access keys into repository secrets.',
              'Apply least-privilege `permissions:` blocks at the workflow level (`contents: read`).',
              'Cache `node_modules` / pip wheels cleanly by lockfile hash to keep CI feedback under 2 minutes.',
            ],
            conceptNotes: [
              {
                heading: 'Least-Privilege CI Build & Test Workflow',
                body: 'Restrict `GITHUB_TOKEN` permissions and cache dependencies cleanly by lockfile hash.',
                codeSnippet: `name: CI
on: [push, pull_request]
permissions:
  contents: read
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci && npm run lint && npm run build`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand GitHub Actions triggers, runners, jobs, steps, and artifacts.',
                'Run linting, typechecking, unit tests, and build verification on every pull request.',
                'Speed up pipelines dramatically with dependency caching and job matrices.',
                'Lock down GITHUB_TOKEN permissions and pin third-party actions safely.',
                'Authenticate deployments using short-lived OIDC federation instead of static keys.',
                'Build and push Docker images securely to container registries.',
                'Configure staging and production environments with manual approval gates.',
                'Monitor deployment runs and automate instant rollback workflows.',
              ],
              14400
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-cloud-devops',
        title: 'Cloud & DevOps Engineer Mastery Quiz',
        description:
          'Verify mastery across Linux, Docker multi-stage builds, Kubernetes probes, AWS IAM/VPC, Terraform state, and GitHub Actions CI/CD.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-devops-1',
            type: 'multiple-choice',
            prompt: 'Why does Kubernetes distinguish `readinessProbe` from `livenessProbe`?',
            options: [
              { id: 'a', text: '`readinessProbe` pauses Service traffic to warming/overloaded Pods; `livenessProbe` restarts stuck Pods' },
              { id: 'b', text: '`livenessProbe` deletes PersistentVolumes automatically' },
              { id: 'c', text: '`readinessProbe` only runs on GitHub Actions' },
              { id: 'd', text: 'Both probes do the exact same thing' },
            ],
            correctOptionId: 'a',
            explanation:
              'Separating readiness from liveness avoids restarting temporarily busy Pods while shielding users from unready instances.',
          },
          {
            id: 'q-devops-2',
            type: 'multi-select',
            prompt: 'Which practices secure Docker, Terraform, and CI/CD infrastructure? (Select all that apply)',
            options: [
              { id: 'a', text: 'Storing Terraform state in an encrypted, locked remote backend rather than Git' },
              { id: 'b', text: 'Running production containers as a non-root `USER` with `.dockerignore` excluding `.env`' },
              { id: 'c', text: 'Using short-lived OIDC federation in GitHub Actions instead of static cloud keys' },
              { id: 'd', text: 'Deploying production apps using floating `:latest` Docker tags' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Remote locked state, non-root containers, and OIDC auth harden production; `:latest` tags break deterministic rollbacks.',
          },
          {
            id: 'q-devops-3',
            type: 'drag-to-order',
            prompt: 'Order the safe Canary deployment rollout sequence:',
            items: [
              { id: 'do-3', text: 'Shift 100% traffic cleanly (or roll back instantly to v1 on errors)' },
              { id: 'do-1', text: 'Deploy v2 Pods alongside v1 and route 5% canary traffic' },
              { id: 'do-2', text: 'Monitor 5xx error rates, p99 latency, and readiness probes' },
            ],
            correctOrder: ['do-1', 'do-2', 'do-3'],
            explanation:
              'Exposing a small canary percentage and checking Golden Signals catches bad releases before full promotion.',
          },
          {
            id: 'q-devops-4',
            type: 'multiple-choice',
            prompt: 'In Docker Compose, how do you prevent an API container from booting before PostgreSQL accepts connections?',
            options: [
              { id: 'a', text: 'Pair a PostgreSQL `pg_isready` `healthcheck` with `depends_on` `condition: service_healthy`' },
              { id: 'b', text: 'Use `depends_on` with no healthcheck' },
              { id: 'c', text: 'Mount `/etc/passwd` as a volume' },
              { id: 'd', text: 'Remove the database port' },
            ],
            correctOptionId: 'a',
            explanation:
              '`depends_on` alone only waits for process start; `condition: service_healthy` waits until the DB passes readiness checks.',
          },
          {
            id: 'q-devops-5',
            type: 'multiple-choice',
            prompt: 'Where should production RDS/PostgreSQL databases live inside an AWS VPC?',
            options: [
              { id: 'a', text: 'Inside private subnets with no public IP, accessible only from app Security Groups' },
              { id: 'b', text: 'Inside public subnets open to `0.0.0.0/0` on port 5432' },
              { id: 'c', text: 'Inside a public S3 bucket' },
              { id: 'd', text: 'Inside browser `localStorage`' },
            ],
            correctOptionId: 'a',
            explanation:
              'Private subnets plus strict Security Group rules prevent direct internet exposure of stateful databases.',
          },
        ],
      },
    ],
  },
];
