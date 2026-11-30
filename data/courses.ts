import {
  Course,
  CourseModule,
  Lesson,
  Quiz,
  QuizQuestion,
  TranscriptSegment,
} from '@/types/lms';

const VIDEOS = {
  NEXT_BASICS: 'https://www.youtube.com/embed/__mSgDEOyv8',
  REACT_100S: 'https://www.youtube.com/embed/Tn6-PIqc4UM',
  REACT_STATE: 'https://www.youtube.com/embed/SqcY0GlETPk',
  EVENT_LOOP: 'https://www.youtube.com/embed/8aGhZQkoFbQ',
  RAG_IBM: 'https://www.youtube.com/embed/T-D1OfcDW1M',
  AI_BLOCKS: 'https://www.youtube.com/embed/Dddv7P_k60o',
  LLM_DEEP: 'https://www.youtube.com/embed/7xTGNNLPyMI',
  SYS_ALGOS: 'https://www.youtube.com/embed/xbgzl2maQUU',
  RAFT_DIST: 'https://www.youtube.com/embed/uXEYuDwm7e4',
  BFS_DFS: 'https://www.youtube.com/embed/pcKY4hjDrxk',
  DAG_TOPO: 'https://www.youtube.com/embed/TXkDpqjDMHA',
  DIJKSTRA: 'https://www.youtube.com/embed/GazC3A4OQTE',
  UNION_FIND: 'https://www.youtube.com/embed/ibjEGG7ylHk',
  CSS_GRID: 'https://www.youtube.com/embed/7kVeCqQCxlk',
  WCAG_POUR: 'https://www.youtube.com/embed/KMB_2Htl9dg',
  CONTAINER_Q: 'https://www.youtube.com/embed/2rlWBZ17Wes',
  TYPESCRIPT: 'https://www.youtube.com/embed/ahCwqrYpIuM',
  BACKPROP_INT: 'https://www.youtube.com/embed/Ilg3gGewQ5U',
  ATTENTION: 'https://www.youtube.com/embed/eMlx5fFNoYc',
  BACKPROP_CALC: 'https://www.youtube.com/embed/tIeHLnjs5U8',
  TRANSFORMERS: 'https://www.youtube.com/embed/wjZofJX0v4M',
  BST_INTRO: 'https://www.youtube.com/embed/JfSdGQdAzq8',
  BST_INSERT: 'https://www.youtube.com/embed/LwpLXm3eb6A',
  PQ_INTRO: 'https://www.youtube.com/embed/wptevk0bshY',
  MIN_MAX_HEAP: 'https://www.youtube.com/embed/HCEr35qpawQ',
};

function makeLongTranscript(lines: string[]): TranscriptSegment[] {
  const step = 8;
  return lines.map((text, idx) => ({
    id: `seg-${idx + 1}`,
    startSec: idx * step,
    endSec: (idx + 1) * step,
    text,
  }));
}

function makeShortTranscript(lines: string[]): TranscriptSegment[] {
  const count = Math.max(1, lines.length);
  const step = Number((15 / count).toFixed(2));
  return lines.map((text, idx) => ({
    id: `seg-${idx + 1}`,
    startSec: Number((idx * step).toFixed(2)),
    endSec: Number(((idx + 1) * step).toFixed(2)),
    text,
  }));
}

function normalizeTranscriptSegments(
  segments: TranscriptSegment[],
  lessonTitle: string,
  durationSec: number
): TranscriptSegment[] {
  const valid = Array.isArray(segments)
    ? segments.filter((s) => s && typeof s.text === 'string' && s.text.trim().length > 0)
    : [];

  if (valid.length >= 8) {
    return valid.map((seg, idx) => {
      const startSec = Number.isFinite(seg.startSec) && seg.startSec >= 0 ? seg.startSec : idx * 4;
      const endSec =
        Number.isFinite(seg.endSec) && seg.endSec > startSec ? seg.endSec : startSec + 4;
      return {
        id: seg.id || `seg-${idx + 1}`,
        startSec,
        endSec,
        text: seg.text.trim(),
      };
    });
  }

  const fallbackLines = [
    `Welcome to ${lessonTitle}.`,
    ...valid.map((s) => s.text.trim()),
    'Review the technical concepts and edge cases in the study guide below.',
    'Pay attention to boundary conditions and failure modes discussed in this module.',
    'Use timestamped notes to bookmark key engineering tradeoffs for review.',
    'Verify your understanding with the module quiz once playback completes.',
  ];
  while (fallbackLines.length < 8) {
    fallbackLines.push(`Key principle ${fallbackLines.length + 1} for ${lessonTitle}.`);
  }

  const step = Math.max(2, Number((Math.max(16, durationSec) / fallbackLines.length).toFixed(2)));
  return fallbackLines.map((text, idx) => ({
    id: `seg-${idx + 1}`,
    startSec: Number((idx * step).toFixed(2)),
    endSec: Number(((idx + 1) * step).toFixed(2)),
    text,
  }));
}

function normalizeLesson(lesson: Lesson): Lesson {
  const safeDuration = Number.isFinite(lesson.durationSec) && lesson.durationSec > 0 ? lesson.durationSec : 120;
  const safeTitle = lesson.title?.trim() || 'Technical Lesson';
  const safeVideo =
    lesson.videoUrl && lesson.videoUrl.startsWith('http') ? lesson.videoUrl : VIDEOS.NEXT_BASICS;

  const baseTakeaways =
    Array.isArray(lesson.keyTakeaways) && lesson.keyTakeaways.length > 0
      ? [...lesson.keyTakeaways]
      : [`Apply ${safeTitle} patterns safely in production TypeScript codebases.`];
  while (baseTakeaways.length < 4) {
    baseTakeaways.push(`Verify ${safeTitle} invariants and boundary cases before shipping.`);
  }

  return {
    id: lesson.id,
    title: safeTitle,
    durationSec: safeDuration,
    videoUrl: safeVideo,
    summary: lesson.summary?.trim() || `Core engineering walkthrough for ${safeTitle}.`,
    objectives:
      Array.isArray(lesson.objectives) && lesson.objectives.length > 0
        ? lesson.objectives
        : [`Master the primary mechanics and failure modes of ${safeTitle}.`],
    keyTakeaways: baseTakeaways.slice(0, 4),
    conceptNotes:
      Array.isArray(lesson.conceptNotes) && lesson.conceptNotes.length > 0
        ? lesson.conceptNotes
        : [
            {
              heading: 'Core Architecture Principle',
              body: lesson.summary?.trim() || `Technical overview of ${safeTitle}.`,
            },
          ],
    transcript: normalizeTranscriptSegments(lesson.transcript, safeTitle, safeDuration),
  };
}

function normalizeModule(mod: CourseModule): CourseModule {
  return {
    id: mod.id,
    title: mod.title?.trim() || 'Curriculum Module',
    description: mod.description?.trim() || 'Structured engineering lessons and applied takeaways.',
    lessons: Array.isArray(mod.lessons) ? mod.lessons.map(normalizeLesson) : [],
  };
}

function normalizeQuestion(q: QuizQuestion): QuizQuestion {
  const safeExplanation =
    q.explanation?.trim() || 'Review the corresponding lesson study guide for the underlying rule.';
  if (q.type === 'drag-to-order') {
    return {
      ...q,
      explanation: safeExplanation,
      items: Array.isArray(q.items) ? q.items : [],
      correctOrder: Array.isArray(q.correctOrder) ? q.correctOrder : [],
    };
  }
  return {
    ...q,
    explanation: safeExplanation,
    options: Array.isArray(q.options) ? q.options : [],
  };
}

function normalizeQuiz(quiz: Quiz): Quiz {
  return {
    id: quiz.id,
    title: quiz.title?.trim() || 'Module Assessment',
    description: quiz.description?.trim() || 'Check your comprehension across core engineering concepts.',
    timeLimitSec: Number.isFinite(quiz.timeLimitSec) && quiz.timeLimitSec >= 60 ? quiz.timeLimitSec : 180,
    passingScorePercent:
      Number.isFinite(quiz.passingScorePercent) && quiz.passingScorePercent > 0
        ? quiz.passingScorePercent
        : 70,
    questions: Array.isArray(quiz.questions) ? quiz.questions.map(normalizeQuestion) : [],
  };
}

function normalizeCourse(course: Course): Course {
  const initials =
    course.instructor?.initials?.trim() ||
    course.instructor?.name
      ?.split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') ||
    'KA';

  return {
    ...course,
    rating: Number.isFinite(course.rating) ? course.rating : 4.8,
    enrolledCount: Number.isFinite(course.enrolledCount) ? course.enrolledCount : 5000,
    durationMinutes: Number.isFinite(course.durationMinutes) ? course.durationMinutes : 150,
    coverGradient: course.coverGradient || 'from-slate-900 via-slate-800 to-sky-900',
    coverAccent: course.coverAccent || '#0284C7',
    instructor: {
      name: course.instructor?.name || 'Kestrel Faculty',
      role: course.instructor?.role || 'Staff Engineer',
      company: course.instructor?.company || 'Kestrel Academy',
      bio: course.instructor?.bio || 'Senior engineering educator and systems architect.',
      initials,
      coursesCount: course.instructor?.coursesCount || 1,
      studentsCount: course.instructor?.studentsCount || 10000,
    },
    modules: Array.isArray(course.modules) ? course.modules.map(normalizeModule) : [],
    quizzes: Array.isArray(course.quizzes) ? course.quizzes.map(normalizeQuiz) : [],
  };
}

const RAW_COURSES: Course[] = [
  {
    id: 'react-nextjs-architecture',
    title: 'Full-Stack React & Next.js Architecture',
    subtitle: 'Server Components, streaming Suspense boundaries, optimistic mutations, and zero-waterfall data flow.',
    description:
      'Master modern React rendering architectures from first principles. Learn how to partition Server and Client Component trees without leaking bundle weight, stream slow panels via granular Suspense boundaries, implement rollback-safe optimistic mutations, and eliminate re-render cascades in production TypeScript codebases.',
    category: 'Web Development',
    level: 'Intermediate',
    rating: 4.9,
    enrolledCount: 14280,
    durationMinutes: 195,
    updatedAt: '2026-10-18',
    coverGradient: 'from-sky-900 via-slate-900 to-cyan-900',
    coverAccent: '#0284C7',
    coverMotif: 'grid-architecture',
    instructor: {
      name: 'Elena Rostova',
      role: 'Principal Frontend Architect',
      company: 'Vercel Alumni Studio',
      bio: 'Elena has architected high-traffic React storefronts and developer tools for over a decade, specializing in rendering performance, hydration budgets, and zero-waterfall data fetching.',
      initials: 'ER',
      coursesCount: 4,
      studentsCount: 38400,
    },
    modules: [
      {
        id: 'mod-rsc-foundations',
        title: 'Module 1: Rendering Boundaries & Streaming Data Flow',
        description: 'Control where components execute, how props serialize across the RSC boundary, and how Suspense streams UI.',
        lessons: [
          {
            id: 'lesson-rsc-tree',
            title: 'Partitioning Server & Client Component Trees',
            durationSec: 240,
            videoUrl: VIDEOS.NEXT_BASICS,
            summary:
              'Push interactive leaf nodes to the edges of your component tree while keeping data-heavy layout shells and parsers strictly on the server.',
            objectives: [
              'Identify which modules belong in the Server vs. Client bundle using the serialization boundary.',
              'Compose Server Components inside Client wrappers via children/slot props without turning the server tree into client code.',
              'Prevent accidental bundle bloat caused by importing server utilities inside "use client" modules.',
            ],
            conceptNotes: [
              {
                heading: 'The Serialization Boundary & Module Graph',
                body: 'Placing "use client" at the top of a file marks an entry point in the bundler graph: every module imported by that file becomes part of the browser JavaScript bundle. However, JSX passed through props (such as children) is already rendered on the server into an RSC payload before reaching the client wrapper.',
                codeSnippet: `// FilterDrawer.tsx ('use client')
export function FilterDrawer({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return open ? <aside>{children}</aside> : <button onClick={() => setOpen(true)}>Filters</button>;
}

// CatalogPage.tsx (Server Component)
export default async function CatalogPage() {
  const facets = await db.queryFacets(); // stays server-only
  return (
    <FilterDrawer>
      <FacetList facets={facets} /> {/* rendered on server, passed as serialized slot */}
    </FilterDrawer>
  );
}`,
              },
              {
                heading: 'Serializable Props Edge Case',
                body: 'Props crossed from a Server Component directly into a Client Component must be JSON-serializable (primitives, plain objects, arrays, Dates, or Server Actions). Passing class instances, functions, or Map/Set objects throws a runtime serialization error.',
              },
            ],
            keyTakeaways: [
              'Push "use client" down to small interactive leaves (buttons, inputs, modals), never top-level layouts.',
              'Use the children-slot pattern to embed Server Components inside interactive Client shells.',
              'Cross the Server-Client boundary exclusively with serializable props or Server Actions.',
              'Audit client bundle imports with server-only guards so DB clients and secrets never leak.',
            ],
            transcript: makeLongTranscript([
              'In React Server Components, the most consequential architectural decision is where you place the use client boundary.',
              'When you add use client to a top-level layout, every component it imports directly gets pulled into the browser bundle.',
              'That includes heavy markdown libraries, syntax highlighters, and date formatting helpers that never needed client interactivity.',
              'Instead, keep page shells, headings, and data fetchers as Server Components that execute once per request or build.',
              'Extract only the interactive leaf—like a search bar, filter drawer, or bookmark toggle—into a dedicated client file.',
              'Crucially, a Client Component can still render Server Components if they are passed as children or named ReactNode props.',
              'React renders those server children on the server first and serializes their virtual tree into the RSC wire payload.',
              'Watch out for the serialization rule: props passed from Server to Client cannot be plain functions, Map instances, or class objects.',
              'Also add the server-only package to sensitive data-access modules so an accidental client import fails immediately at build time.',
              'In the next lesson, we pair clean Server boundaries with granular Suspense streaming to eliminate request waterfalls.',
            ]),
          },
          {
            id: 'lesson-streaming-suspense',
            title: 'Streaming UI with Granular Suspense Boundaries',
            durationSec: 185,
            videoUrl: VIDEOS.REACT_100S,
            summary:
              'Eliminate blocking waterfalls by initiating parallel fetches at the route level and streaming independent Suspense regions.',
            objectives: [
              'Eliminate sequential await waterfalls using Promise.all or un-awaited promise initiation.',
              'Size Suspense fallback skeletons to match final DOM geometry and avoid Cumulative Layout Shift (CLS).',
              'Isolate slow microservices with paired ErrorBoundary + Suspense wrappers.',
            ],
            conceptNotes: [
              {
                heading: 'Breaking Sequential Waterfalls',
                body: 'Awaiting userProfile before starting fetchRecommendations forces two round-trips in series. Initiating independent promises before awaiting—or placing each async component in its own <Suspense> boundary—lets the fast primary shell flush over HTTP chunked transfer immediately.',
                codeSnippet: `export default function CourseOverview({ id }: { id: string }) {
  return (
    <div className="grid grid-cols-12 gap-6">
      <CourseHeader id={id} /> {/* fast primary shell */}
      <Suspense fallback={<ReviewsSkeleton />}>
        <CourseReviews id={id} /> {/* streams independently when ready */}
      </Suspense>
    </div>
  );
}`,
              },
              {
                heading: 'Error Isolation Rule',
                body: 'If an awaited promise inside a streamed Suspense boundary rejects without an ErrorBoundary above it, React aborts that subtree and bubbles to the nearest error.tsx boundary, potentially hiding healthy sibling panels.',
              },
            ],
            keyTakeaways: [
              'Never block the entire HTML document on a non-critical secondary widget.',
              'Initiate independent server fetches in parallel via Promise.all before awaiting.',
              'Match skeleton heights and aspect ratios to loaded content to keep CLS near 0.00.',
              'Pair each async Suspense boundary with a localized ErrorBoundary for partial-failure resilience.',
            ],
            transcript: makeLongTranscript([
              'If a route handler awaits three independent queries sequentially, total latency equals the sum of all three.',
              'Even worse, awaiting a slow analytics query before returning JSX blocks Time to First Byte for the entire page.',
              'HTTP streaming with React Suspense lets the server flush the header, navigation, and above-the-fold title immediately.',
              'Place slow secondary regions—such as peer reviews or recommendation shelves—inside independent Suspense boundaries.',
              'Always give each fallback skeleton the exact height and aspect ratio of the final card to prevent layout shifts.',
              'When two fetches are both required inside one component, trigger both promises first and resolve them with Promise.all.',
              'Pair every streaming Suspense boundary with a localized ErrorBoundary so one failed upstream service never blanks the screen.',
              'On the client, measure real Time to First Byte and Largest Contentful Paint using PerformanceObserver rather than guesswork.',
              'Notice how progressive streaming keeps interactive controls responsive even when backend queries take 800 milliseconds.',
              'Next, we move to client-side mutation resilience: optimistic updates and deterministic rollbacks.',
            ]),
          },
        ],
      },
      {
        id: 'mod-state-mutations',
        title: 'Module 2: Optimistic State & Resilient Storage',
        description: 'Build instant-feeling mutations with clean rollbacks and reload-safe URL/localStorage synchronization.',
        lessons: [
          {
            id: 'lesson-optimistic-ui',
            title: 'Optimistic Updates & Rollback Guarantees',
            durationSec: 15,
            videoUrl: VIDEOS.REACT_STATE,
            summary:
              'Deliver <100ms UI feedback on mutations while snapshotting previous state for race-free rollbacks.',
            objectives: [
              'Snapshot previous state safely before applying an optimistic UI update.',
              'Prevent out-of-order stale responses from overwriting newer user clicks.',
            ],
            conceptNotes: [
              {
                heading: 'Snapshot & Request Sequencing',
                body: 'Rapidly toggling a bookmark or completion checkbox twice can cause Request 1 to resolve after Request 2. Track a monotonic mutation counter or AbortController per item ID so stale responses never clobber newer optimistic state.',
                codeSnippet: `const prev = state.completedIds;
setCompletedIds([...prev, lessonId]); // instant optimistic feedback
try {
  await api.markComplete(lessonId, { signal: controller.signal });
} catch (err) {
  if (!controller.signal.aborted) setCompletedIds(prev); // clean rollback
}`,
              },
            ],
            keyTakeaways: [
              'Capture an immutable snapshot prior to mutating optimistic UI state.',
              'Use AbortController or sequence tokens to guard against out-of-order responses.',
              'Attach idempotency keys to write endpoints so network retries remain duplicate-safe.',
              'Surface failures with non-blocking inline retry controls instead of modal alerts.',
            ],
            transcript: makeShortTranscript([
              'Users perceive interactions settling under 100 milliseconds as instant, while 400ms waits feel sluggish.',
              'Optimistic UI updates state immediately on click, before the asynchronous request returns.',
              'Always snapshot the prior immutable state so a rejected request rolls back cleanly.',
              'If a user toggles twice rapidly, an older response arriving late can corrupt state.',
              'Guard against race conditions using an AbortController or per-item sequence counter.',
              'Use idempotency keys on POST writes so automatic retries never create duplicate records.',
              'Render inline recovery prompts next to the failed control rather than disruptive alerts.',
              'Always persist critical offline drafts to localStorage inside defensive try/catch blocks.',
            ]),
          },
          {
            id: 'lesson-url-state',
            title: 'Synchronizing Filter State with URL Parameters',
            durationSec: 15,
            videoUrl: VIDEOS.NEXT_BASICS,
            summary:
              'Keep catalog search, category chips, sorting, and pagination shareable, bookmarkable, and reload-safe.',
            objectives: [
              'Debounce rapid text search inputs before mutating router history.',
              'Reset page indices to 1 whenever upstream filters narrow the result set.',
            ],
            conceptNotes: [
              {
                heading: 'Pagination Reset Invariant',
                body: 'A classic catalog bug occurs when a user is on Page 4, types a search query that returns 3 results, and stays stuck on Page 4 seeing an empty grid. Always reset currentPage to 1 inside the same state transition that updates search or category filters.',
                codeSnippet: `function updateSearchFilter(query: string) {
  setSearchInput(query);
  setCurrentPage(1); // invariant: reset page when result set narrows
}`,
              },
            ],
            keyTakeaways: [
              'Reset pagination to page 1 whenever search, category, or level filters change.',
              'Debounce text inputs (150–250ms) to avoid thrashing expensive filter/sort passes.',
              'Keep raw input state decoupled from debounced query state so typing never lags.',
              'Validate parsed URL/storage parameters against allowed enums with safe fallbacks.',
            ],
            transcript: makeShortTranscript([
              'When catalog filters live solely in memory, reloading the browser erases every selection.',
              'Debouncing search input around 180 milliseconds keeps typing fluid without excess re-renders.',
              'Always reset pagination back to page 1 whenever a filter narrows the dataset.',
              'Otherwise a user sitting on page 3 sees a false empty state after filtering.',
              'Validate incoming route or storage parameters against allowlists before indexing arrays.',
              'Guard hash routing under static hosts so hard refreshes on nested lessons never 404.',
              'Separate raw input state from debounced filter state to prevent cursor jumps.',
              'Clean state invariants turn multi-filter catalogs into reliable everyday tools.',
            ]),
          },
        ],
      },
      {
        id: 'mod-perf-audits',
        title: 'Module 3: Profiling & Production Readiness',
        description: 'Eliminate re-render cascades and isolate high-frequency updates like 60fps media timers.',
        lessons: [
          {
            id: 'lesson-render-profiling',
            title: 'Eliminating Unnecessary Re-Render Cascades',
            durationSec: 210,
            videoUrl: VIDEOS.REACT_100S,
            summary:
              'Split high-frequency state (such as video timecodes) from low-frequency global context to keep frames locked at 60fps.',
            objectives: [
              'Prevent global Context updates from re-rendering unrelated sibling subtrees every second.',
              'Avoid unstable object/array references in useEffect dependency arrays.',
            ],
            conceptNotes: [
              {
                heading: 'Splitting High-Frequency vs. Persistent State',
                body: 'Updating React Context every 250ms with video.currentTime re-renders every consumer across the app. Keep sub-second playback time local to the VideoPlayer/LessonPlayer leaf, and only persist integer seconds to ProgressContext every 2 seconds (or on pause/seek).',
                codeSnippet: `useEffect(() => {
  if (!isPlaying) return;
  const id = window.setInterval(() => {
    onPersistPosition(currentTimeRef.current); // throttled 2s persistence
  }, 2000);
  return () => window.clearInterval(id);
}, [isPlaying, onPersistPosition]);`,
              },
              {
                heading: 'Stable Effect Dependencies',
                body: 'Passing an inline object literal `{ courseId, lessonId }` into a useEffect dependency array triggers the effect on every render because `Object.is({}, {})` is false. Pass primitive strings/numbers instead.',
              },
            ],
            keyTakeaways: [
              'Keep sub-second timer ticks local; throttle persistence writes to 2-second intervals.',
              'Use primitive values in useEffect dependency arrays to avoid accidental infinite loops.',
              'Memoize expensive filter/sort pipelines with useMemo instead of duplicating state.',
              'Use React keys (key={lessonId}) to reset component state cleanly instead of useEffect setState.',
            ],
            transcript: makeLongTranscript([
              'Open the React DevTools Profiler and record playback of a custom video player.',
              'If your global ProgressContext holds live currentTime, every tick re-renders the header, sidebar, and cards.',
              'Instead, isolate sub-second timecodes inside local player state and throttle storage writes to every two seconds.',
              'Another common source of wasted commits is passing fresh inline objects into useEffect dependency arrays.',
              'React compares dependencies with Object.is, so a new object literal triggers the effect on every single render.',
              'Prefer primitive strings, numbers, and booleans—or stabilize callbacks with useCallback.',
              'When switching between lessons or quizzes, pass a unique React key prop to reset inner state declaratively.',
              'Keyed remounting eliminates fragile cleanup effects and satisfies React 19 strict purity checks.',
              'Finally, profile layout shifts and confirm keyboard focus rings survive every tab switch.',
              'With rendering performance verified, test your knowledge in the React Architecture assessment.',
            ]),
          },
          {
            id: 'lesson-bundle-audits',
            title: 'Hydration Budgets, Code Splitting & Web Vitals',
            durationSec: 15,
            videoUrl: VIDEOS.EVENT_LOOP,
            summary:
              'Keep First-Load JS lean via dynamic route imports, defer heavy charts cleanly, and track INP & CLS.',
            objectives: [
              'Identify bloated third-party client chunks with bundle analyzer treemaps.',
              'Measure Interaction to Next Paint (INP) on real interactive controls rather than synthetic averages.',
            ],
            conceptNotes: [
              {
                heading: 'Dynamic Imports Without Layout Jumps',
                body: 'Lazy-loading heavy client widgets via `next/dynamic` cuts initial hydration JS, but rendering `null` while loading triggers CLS when the widget mounts. Pair every dynamic import with a fixed-height placeholder matching final geometry.',
                codeSnippet: `const AnalyticsPanel = dynamic(() => import('./AnalyticsPanel'), {
  ssr: false,
  loading: () => <div className="h-[320px] rounded-xl bg-slate-100 animate-pulse" />,
});`,
              },
            ],
            keyTakeaways: [
              'Keep initial route hydration JS small so main-thread parsing finishes fast on mobile CPUs.',
              'Always reserve explicit height on lazy-loaded chart or editor containers.',
              'Keep heavy array sorting and JSON parsing off hot keystroke handlers.',
              'Track INP <= 200ms across filter drawers, tabs, and video scrubbers.',
            ],
            transcript: makeShortTranscript([
              'Shipping 400 kilobytes of unnecessary client JavaScript delays hydration on mobile processors.',
              'Inspect bundle treemaps to spot accidental imports of heavy parsers or date locales.',
              'Defer rarely opened drawers and rich chart widgets with dynamic client imports.',
              'Always pass a fixed-dimension loading placeholder so late mounts never shift surrounding cards.',
              'Track Interaction to Next Paint to catch sluggish click handlers in real user sessions.',
              'Move heavy array sorting or transcript filtering out of hot input keystroke paths.',
              'Verify Core Web Vitals on throttled 4x CPU profiles before shipping major releases.',
              'You are now ready for the React & Next.js Architecture Assessment.',
            ]),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-react-arch',
        title: 'React & Next.js Architecture Assessment',
        description:
          'Test your mastery of RSC serialization boundaries, Suspense waterfalls, optimistic rollbacks, and render profiling.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-rsc-1',
            type: 'multiple-choice',
            prompt:
              'A Server Component fetches sensitive pricing rules and passes <PricingTable /> as `children` to a `"use client"` `<Modal>` component. What happens at build and runtime?',
            options: [
              { id: 'a', text: 'PricingTable becomes a Client Component and leaks its database imports to the browser' },
              { id: 'b', text: 'PricingTable executes on the server and its serialized RSC output renders inside Modal without shipping server code to the client' },
              { id: 'c', text: 'Next.js throws a compile error because Client Components cannot accept children' },
              { id: 'd', text: 'Modal automatically converts into a Server Component and loses useState' },
            ],
            correctOptionId: 'b',
            explanation:
              'Passing Server Components via JSX props (children/slots) evaluates them on the server first; only importing a module directly inside a "use client" file pulls it into the client bundle.',
          },
          {
            id: 'q-rsc-2',
            type: 'multi-select',
            prompt:
              'Which practices prevent sequential request waterfalls and layout shifts when streaming Suspense regions? (Select all that apply)',
            options: [
              { id: 'a', text: 'Wrapping independent slow widgets in separate <Suspense> boundaries' },
              { id: 'b', text: 'Sizing skeleton fallbacks to match final card height and aspect ratio' },
              { id: 'c', text: 'Awaiting non-critical analytics queries in the root layout before returning JSX' },
              { id: 'd', text: 'Pairing <Suspense> with an ErrorBoundary to isolate partial upstream failures' },
            ],
            correctOptionIds: ['a', 'b', 'd'],
            explanation:
              'Separate Suspense boundaries, matched skeleton geometry (zero CLS), and ErrorBoundaries prevent blocking and isolate failures. Awaiting slow analytics in the root layout blocks TTFB for the entire page.',
          },
          {
            id: 'q-rsc-3',
            type: 'drag-to-order',
            prompt:
              'Order the lifecycle steps of a race-safe optimistic UI mutation from user click to final reconciliation:',
            items: [
              { id: 'step-3', text: 'Dispatch network mutation with AbortController / sequence token' },
              { id: 'step-1', text: 'Capture an immutable snapshot of current valid state' },
              { id: 'step-4', text: 'Ignore stale aborted responses or roll back to snapshot on error' },
              { id: 'step-2', text: 'Apply the expected state transition immediately in UI (<100ms)' },
            ],
            correctOrder: ['step-1', 'step-2', 'step-3', 'step-4'],
            explanation:
              'Snapshot prior state before mutating, update the UI immediately, send the guarded request, and reconcile/rollback only if the latest request fails.',
          },
          {
            id: 'q-rsc-4',
            type: 'multiple-choice',
            prompt:
              'A user is on Page 3 of a course catalog, then types a search query returning 2 matches, and suddenly sees an empty grid. What is the root cause?',
            options: [
              { id: 'a', text: 'Array.prototype.slice skips items when search text is lowercase' },
              { id: 'b', text: 'currentPage remained 3 after filtering narrowed totalPages to 1' },
              { id: 'c', text: 'IntersectionObserver disconnected too early' },
              { id: 'd', text: 'Debouncing hid the first two results' },
            ],
            correctOptionId: 'b',
            explanation:
              'When filters narrow the dataset, slicing at `(3 - 1) * pageSize` reads past the end of a 2-item array unless currentPage is reset to 1 (or clamped to totalPages).',
          },
          {
            id: 'q-rsc-5',
            type: 'multi-select',
            prompt:
              'Which techniques keep custom video playback smooth and prevent React render cascades? (Select all that apply)',
            options: [
              { id: 'a', text: 'Keeping sub-second timecodes local to the player and throttling storage writes to 2s intervals' },
              { id: 'b', text: 'Using primitive strings/numbers in useEffect dependency arrays rather than inline object literals' },
              { id: 'c', text: 'Calling JSON.stringify on the entire app state inside every 60fps animation frame' },
              { id: 'd', text: 'Using a unique React key prop when switching lessons instead of resetting state inside useEffect' },
            ],
            correctOptionIds: ['a', 'b', 'd'],
            explanation:
              'Local high-frequency state, primitive effect dependencies, and keyed remounting avoid unnecessary tree-wide commits and render loops; serializing JSON on every 60fps frame stalls the main thread.',
          },
        ],
      },
    ],
  },
  {
    id: 'applied-llm-rag-systems',
    title: 'Applied LLM Engineering & RAG Systems',
    subtitle: 'Semantic chunking, hybrid BM25 + dense retrieval, schema grounding, and automated eval harnesses.',
    description:
      'Go far beyond basic prompt wrappers. Build deterministic Retrieval-Augmented Generation pipelines with structure-aware chunking, hybrid BM25 + dense vector fusion (RRF), schema-constrained citation verification, and split retrieval/generation evaluation suites.',
    category: 'AI & Machine Learning',
    level: 'Intermediate',
    rating: 4.8,
    enrolledCount: 11890,
    durationMinutes: 220,
    updatedAt: '2026-11-02',
    coverGradient: 'from-indigo-950 via-slate-900 to-sky-950',
    coverAccent: '#4F46E5',
    coverMotif: 'vector-embedding',
    instructor: {
      name: 'Dr. Marcus Chen',
      role: 'Staff Applied AI Engineer',
      company: 'Horizon Labs',
      bio: 'Marcus leads retrieval and evaluation infrastructure for enterprise knowledge engines, focusing on grounded reasoning, low-latency reranking, and hallucination mitigation.',
      initials: 'MC',
      coursesCount: 3,
      studentsCount: 29100,
    },
    modules: [
      {
        id: 'mod-rag-retrieval',
        title: 'Module 1: Document Ingestion & Hybrid Retrieval',
        description: 'Preserve semantic context during chunking and merge lexical + vector rankings.',
        lessons: [
          {
            id: 'lesson-chunking-strategy',
            title: 'Structure-Aware Chunking & Contextual Headers',
            durationSec: 230,
            videoUrl: VIDEOS.RAG_IBM,
            summary:
              'Avoid slicing tables and clauses mid-sentence by chunking along structural AST boundaries with parent breadcrumb metadata.',
            objectives: [
              'Choose token window sizes and overlap ratios based on embedding model limits and query granularity.',
              'Prepend hierarchical section titles (breadcrumbs) to chunks so isolated paragraphs keep their subject.',
            ],
            conceptNotes: [
              {
                heading: 'Why Fixed Character Splitting Fails',
                body: 'Splitting raw text every 500 characters cuts markdown tables, code blocks, and pronoun references in half. A chunk reading "It costs $49/month after the trial" without its heading ("Enterprise Tier Pricing") matches poorly against "Enterprise plan price".',
                codeSnippet: `// Contextual chunk enrichment
const indexedText = [
  \`Document: \${doc.title}\`,
  \`Section: \${chunk.headingBreadcrumb}\`,
  chunk.body,
].join('\\n\\n');`,
              },
              {
                heading: 'Overlap & Offset Preservation',
                body: 'A 10–15% token overlap across adjacent paragraphs prevents boundary loss, while storing exact character offsets enables clickable UI citations back to the original page.',
              },
            ],
            keyTakeaways: [
              'Parse markdown/HTML headings and keep code/table blocks atomic before splitting paragraphs.',
              'Prepend document title + section path into the embedded text, not just side metadata.',
              'Target 256–512 tokens for precision fact lookup; larger 800+ token windows dilute cosine similarity.',
              'Store exact byte/line offsets plus tenant ACL metadata alongside every chunk for verifiable UI citations.',
            ],
            transcript: makeLongTranscript([
              'Most RAG accuracy failures originate in ingestion and chunking long before a prompt ever reaches an LLM.',
              'Naive fixed-character splitters slice markdown tables, function definitions, and multi-sentence arguments right down the middle.',
              'Worse, an isolated paragraph that begins with "This flag must be disabled in production" loses which flag it refers to.',
              'Fix this by parsing document structure first—splitting along headings, lists, and fenced code blocks.',
              'Then prepend a short breadcrumb header containing the document title and parent section headings onto every chunk.',
              'That single contextual header lets the embedding vector encode both the local paragraph and its global topic.',
              'Keep chunk sizes around 300 to 500 tokens for technical Q&A so irrelevant surrounding prose does not dilute similarity.',
              'Use a modest 10 to 15 percent overlap between sibling paragraphs, and store exact source offsets for UI citations.',
              'Also store access-control tags and updated timestamps as structured metadata for pre-filtering.',
              'In the next lesson, we combine dense embeddings with BM25 lexical search using Reciprocal Rank Fusion.',
            ]),
          },
          {
            id: 'lesson-hybrid-search',
            title: 'Hybrid Search, RRF & Cross-Encoder Reranking',
            durationSec: 15,
            videoUrl: VIDEOS.AI_BLOCKS,
            summary:
              'Combine exact BM25 keyword matching with dense vector similarity and fuse candidate lists deterministically.',
            objectives: [
              'Explain why pure dense embeddings miss exact error codes, SKUs, and identifiers.',
              'Compute Reciprocal Rank Fusion (RRF) scores without normalizing incompatible raw similarity scales.',
            ],
            conceptNotes: [
              {
                heading: 'Reciprocal Rank Fusion Formula',
                body: 'BM25 produces unbounded positive scores while cosine similarity sits in [-1, 1], making raw weighted averages brittle. RRF uses only ordinal rank positions `r` from each retriever: `score(d) = Σ 1 / (k + r(d))` with smoothing constant `k = 60`.',
                codeSnippet: `function fuseRRF(rankedLists: string[][], k = 60): string[] {
  const scores = new Map<string, number>();
  for (const list of rankedLists) {
    list.forEach((docId, idx) => {
      scores.set(docId, (scores.get(docId) ?? 0) + 1 / (k + idx + 1));
    });
  }
  return [...scores.entries()].sort((a, b) => b[1] - a[1]).map(([id]) => id);
}`,
              },
            ],
            keyTakeaways: [
              'Always pair dense vectors with BM25 when queries contain error codes, API names, or SKUs.',
              'Use RRF (k = 60) to merge rankings cleanly without fragile score calibration.',
              'Enforce user ACL permission filters before retrieval so unauthorized passages never rank.',
              'Rerank top 25 fused candidates with a cross-encoder before stuffing top 5 into the LLM context.',
            ],
            transcript: makeShortTranscript([
              'Pure dense vector embeddings excel at synonyms but frequently miss exact identifiers like ERR_SSL_PROTOCOL or SKU-409.',
              'Lexical BM25 matches exact rare tokens reliably, making BM25 plus vectors complementary.',
              'Never average raw BM25 scores directly with cosine similarity because their scales are incompatible.',
              'Instead, merge both ranked lists using Reciprocal Rank Fusion: sum of 1 divided by 60 plus rank.',
              'Apply metadata permission filters before retrieval so unauthorized chunks never enter the candidate pool.',
              'Finally, pass the top 25 fused chunks through a cross-encoder reranker to select the best 5.',
              'Cross-encoders attend jointly across query and passage tokens, boosting precision dramatically.',
              'Next, we constrain LLM outputs with JSON schemas and deterministic citation verification.',
            ]),
          },
        ],
      },
      {
        id: 'mod-rag-evals',
        title: 'Module 2: Grounding & Evaluation Harnesses',
        description: 'Verify citations programmatically and measure retrieval vs. generation metrics separately.',
        lessons: [
          {
            id: 'lesson-structured-outputs',
            title: 'Schema-Constrained Outputs & Citation Verification',
            durationSec: 190,
            videoUrl: VIDEOS.LLM_DEEP,
            summary:
              'Enforce typed JSON responses, require inline chunk IDs for every claim, and verify groundedness before rendering.',
            objectives: [
              'Separate answer synthesis from deterministic citation ID verification.',
              'Design safe abstention paths when retrieved context lacks sufficient evidence.',
            ],
            conceptNotes: [
              {
                heading: 'Post-Generation Citation Guard',
                body: 'Even schema-constrained models can emit a syntactically valid chunkId that was never in the retrieved top-K set or misquote its content. Always validate `citedChunkIds.every(id => retrievedIdSet.has(id))` server-side before returning to the user.',
                codeSnippet: `const allowedIds = new Set(topChunks.map((c) => c.id));
const validCitations = parsed.citations.filter((id) => allowedIds.has(id));
if (parsed.status === 'answered' && validCitations.length === 0) {
  return { status: 'insufficient_evidence', answer: 'No verified source found.' };
}`,
              },
            ],
            keyTakeaways: [
              'JSON schemas guarantee syntax, NOT factual truth—always validate cited IDs against retrieved chunks.',
              'Include an explicit "insufficient_evidence" enum branch so the model can abstain cleanly.',
              'Sanitize rendered markdown/links so untrusted corpus text never injects unsafe URLs.',
              'Track time-to-first-token (TTFT) and token counts separately for reranker vs. generator.',
            ],
            transcript: makeLongTranscript([
              'Structured JSON outputs prevent parsing crashes, yet a valid JSON object can still contain fabricated facts.',
              'Require the model to return an explicit status field—answered or insufficient_evidence—plus cited chunk IDs.',
              'Instruct the model that every factual claim must reference at least one retrieved chunk identifier.',
              'On the backend, verify deterministically that every cited ID actually belongs to the retrieved top-K set.',
              'If the model returns answered with zero valid citations, downgrade the response to an abstention message.',
              'Never force a model to answer when retrieval recall fails; transparent abstention protects user trust.',
              'Also sanitize rendered markdown or links so untrusted document text cannot inject javascript URLs.',
              'Log retrieval scores alongside final citation counts so engineers can spot low-confidence queries fast.',
              'In the final lesson, we build an automated regression evaluation suite over a golden dataset.',
              'Separating retrieval recall from generation faithfulness turns prompt tuning into measurable engineering.',
            ]),
          },
          {
            id: 'lesson-rag-evals',
            title: 'Building Automated RAG Regression Suites',
            durationSec: 15,
            videoUrl: VIDEOS.RAG_IBM,
            summary:
              'Measure Retrieval Recall@K, Context Precision, and Claim Faithfulness independently on every pipeline change.',
            objectives: [
              'Diagnose whether a bad answer came from missed retrieval vs. unfaithful generation.',
              'Version chunking config, embedding model, and system prompt together in CI.',
            ],
            conceptNotes: [
              {
                heading: 'Diagnostic Matrix: Retrieval vs. Generation',
                body: 'If Recall@5 is low, changing the system prompt will never fix the answer—the right passage never entered the prompt. If Recall@5 is high (>90%) but Faithfulness is low, the generator is ignoring or extrapolating beyond context.',
                codeSnippet: `function recallAtK(retrievedIds: string[], expectedIds: string[], k = 5): number {
  const topK = new Set(retrievedIds.slice(0, k));
  const hits = expectedIds.filter((id) => topK.has(id)).length;
  return expectedIds.length > 0 ? hits / expectedIds.length : 1;
}`,
              },
            ],
            keyTakeaways: [
              'Maintain 50–100 golden (question, expectedChunkIds, referenceAnswer) triples.',
              'Measure Retrieval Recall@K deterministically with zero LLM-as-judge cost.',
              'Include unanswerable trap questions in CI evals to measure abstention precision.',
              'Gate prompt or chunk-size PRs on regression thresholds just like unit tests.',
            ],
            transcript: makeShortTranscript([
              'Spot-checking three queries by hand hides regressions whenever you adjust chunk sizes or prompts.',
              'Curate a golden dataset of 50 to 100 real questions paired with their ground-truth source chunk IDs.',
              'Measure Retrieval Recall@K first—it is fast, deterministic, and costs zero LLM judge tokens.',
              'If the ground-truth chunk never reached top 5, tweaking the system prompt cannot fix the answer.',
              'Once retrieval recall is strong, evaluate Claim Faithfulness against the retrieved context.',
              'Also include unanswerable trap questions in your eval set to measure abstention accuracy.',
              'Version your chunker parameters, embedding model ID, and prompt template as one immutable artifact.',
              'Complete the LLM & RAG assessment next to test your retrieval engineering instincts.',
            ]),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-rag-systems',
        title: 'LLM & RAG Architecture Quiz',
        description: 'Test your command of chunking boundaries, hybrid RRF fusion, grounding guards, and RAG diagnostics.',
        timeLimitSec: 210,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-rag-1',
            type: 'multiple-choice',
            prompt:
              'Why does Reciprocal Rank Fusion (RRF) outperform a simple weighted sum of raw BM25 and cosine similarity scores?',
            options: [
              { id: 'a', text: 'BM25 scores are unbounded while cosine similarity lies in [-1, 1], making raw weighted sums brittle across queries' },
              { id: 'b', text: 'RRF eliminates the need to run vector search at query time' },
              { id: 'c', text: 'Cosine similarity cannot rank more than 10 documents' },
              { id: 'd', text: 'RRF automatically translates queries into SQL' },
            ],
            correctOptionId: 'a',
            explanation:
              'BM25 scores vary wildly in magnitude across query lengths and corpus stats, whereas RRF relies strictly on rank positions `1 / (60 + rank)`, avoiding fragile score calibration.',
          },
          {
            id: 'q-rag-2',
            type: 'drag-to-order',
            prompt: 'Order the execution stages of a secure, high-precision Hybrid RAG query pipeline:',
            items: [
              { id: 'rag-3', text: 'Fuse candidates with RRF (k=60) and cross-encoder rerank top 25 → top 5' },
              { id: 'rag-1', text: 'Apply user ACL/tenant metadata filter predicates before vector/BM25 scan' },
              { id: 'rag-4', text: 'Generate schema-constrained answer and verify cited chunk IDs server-side' },
              { id: 'rag-2', text: 'Execute parallel BM25 lexical and dense vector retrieval' },
            ],
            correctOrder: ['rag-1', 'rag-2', 'rag-3', 'rag-4'],
            explanation:
              'Enforce access-control filters prior to/during retrieval so unauthorized data never enters the context window, run parallel retrieval, fuse/rerank, then generate and verify citations.',
          },
          {
            id: 'q-rag-3',
            type: 'multi-select',
            prompt:
              'Your RAG evaluation shows Recall@5 = 42% and Faithfulness = 94%. Which actions directly address the bottleneck? (Select all that apply)',
            options: [
              { id: 'a', text: 'Prepend document/section breadcrumb headers to chunks and switch to structure-aware splitting' },
              { id: 'b', text: 'Add BM25 hybrid retrieval to catch exact identifiers and error codes' },
              { id: 'c', text: 'Lower generation temperature from 0.2 to 0.0 while keeping the exact same retrieved chunks' },
              { id: 'd', text: 'Increase initial candidate pool before cross-encoder reranking (e.g. top-50 → top-5)' },
            ],
            correctOptionIds: ['a', 'b', 'd'],
            explanation:
              '94% Faithfulness proves the generator is already sticking to retrieved text; 42% Recall@5 means retrieval is missing the right passages. Better chunking, hybrid BM25, and broader pre-rerank recall fix retrieval; lowering temperature only changes generation.',
          },
          {
            id: 'q-rag-4',
            type: 'multiple-choice',
            prompt:
              'An LLM returns valid JSON matching your Zod/JSON schema, including `citations: ["chunk-999"]`. Why must the backend still validate `citations`?',
            options: [
              { id: 'a', text: 'JSON Schema validates string types, not whether "chunk-999" actually existed in the retrieved top-K context' },
              { id: 'b', text: 'JSON.parse strips array elements over 5 characters' },
              { id: 'c', text: 'Zod schemas automatically delete unknown chunk IDs' },
              { id: 'd', text: 'Schemas only apply when temperature is 1.0' },
            ],
            correctOptionId: 'a',
            explanation:
              'Structured output constraints guarantee syntactic conformance to types/enums, not semantic membership in the retrieved set—the server must verify every cited ID against `retrievedIds`.',
          },
          {
            id: 'q-rag-5',
            type: 'multi-select',
            prompt:
              'Which practices improve chunk retrieval quality on technical documentation? (Select all that apply)',
            options: [
              { id: 'a', text: 'Keeping markdown tables and fenced code blocks intact rather than splitting mid-block' },
              { id: 'b', text: 'Including parent heading hierarchy inside the text passed to the embedding model' },
              { id: 'c', text: 'Combining the entire 80-page manual into a single chunk so nothing is missed' },
              { id: 'd', text: 'Storing source byte/line offsets for UI jump-to-source citations' },
            ],
            correctOptionIds: ['a', 'b', 'd'],
            explanation:
              'Atomic blocks, contextual headings, and source offsets preserve semantic signal and traceability; giant single chunks dilute vector similarity across unrelated topics.',
          },
        ],
      },
    ],
  },
  {
    id: 'distributed-systems-apis',
    title: 'Distributed Systems & High-Throughput APIs',
    subtitle: 'Idempotency keys, transactional outbox, token-bucket limiters, jittered backoff, and quorum math.',
    description:
      'Design backend APIs and event pipelines that remain consistent under partial network failures, retries, and replica lag. Master atomic idempotency locking, the transactional outbox pattern, distributed rate limiting, and W + R > N quorum overlap with monotonic fencing tokens.',
    category: 'System Design',
    level: 'Advanced',
    rating: 4.9,
    enrolledCount: 9420,
    durationMinutes: 260,
    updatedAt: '2026-10-29',
    coverGradient: 'from-slate-950 via-zinc-900 to-sky-950',
    coverAccent: '#0EA5E9',
    coverMotif: 'distributed-mesh',
    instructor: {
      name: 'Samir Patel',
      role: 'Distinguished Systems Engineer',
      company: 'CloudScale Infrastructure',
      bio: 'Samir has designed multi-region payment ledgers and event-streaming brokers handling millions of requests per second with strict durability guarantees.',
      initials: 'SP',
      coursesCount: 5,
      studentsCount: 41200,
    },
    modules: [
      {
        id: 'mod-sys-reliability',
        title: 'Module 1: Retries, Idempotency & Rate Limiting',
        description: 'Eliminate duplicate writes during network timeouts and stop thundering herds.',
        lessons: [
          {
            id: 'lesson-idempotency-keys',
            title: 'Idempotency Keys & The Transactional Outbox',
            durationSec: 250,
            videoUrl: VIDEOS.SYS_ALGOS,
            summary:
              'Guarantee at-most-once business side effects across network retries and eliminate dual-write inconsistencies.',
            objectives: [
              'Handle concurrent duplicate requests with the same Idempotency-Key safely using in-flight locks.',
              'Reject mismatched request payloads reusing an old Idempotency-Key (422/409 conflict).',
              'Solve the DB + Kafka dual-write problem using the Transactional Outbox pattern.',
            ],
            conceptNotes: [
              {
                heading: 'Hash Validation & In-Flight Locking',
                body: 'Storing only the key is insufficient: if a client accidentally reuses an idempotency key with a different amount or target, returning the cached response silently hides a bug. Store a SHA-256 request digest alongside the key and return 422 Unprocessable Entity on mismatch, or 409 Conflict if the first request is still in-flight.',
                codeSnippet: `BEGIN;
INSERT INTO idempotency_keys (key, request_hash, status)
VALUES ($1, $2, 'IN_PROGRESS') ON CONFLICT DO NOTHING;
-- If conflict: check status ('COMPLETED' -> replay cached JSON; 'IN_PROGRESS' -> 409)
INSERT INTO ledger_entries (...) VALUES (...);
INSERT INTO outbox_events (topic, payload) VALUES ('payment.settled', $3);
UPDATE idempotency_keys SET status='COMPLETED', response=$4 WHERE key=$1;
COMMIT;`,
              },
            ],
            keyTakeaways: [
              'Never write to Postgres and publish to Kafka outside a shared ACID boundary (dual-write race).',
              'Always compare a SHA-256 request body hash when replaying an Idempotency-Key.',
              'Return 409 Conflict when an identical key arrives while the initial request is still in flight.',
              'Consumers reading from an Outbox relay must still be idempotent (outbox guarantees at-least-once delivery).',
            ],
            transcript: makeLongTranscript([
              'When an HTTP POST request times out on the client, the client cannot know if the server crashed before or after committing.',
              'Retrying a non-idempotent charge endpoint risks double-charging the customer.',
              'Idempotency keys let the client attach a unique UUID per logical operation so retries return the original result.',
              'Always insert the key inside a database transaction with a unique constraint before calling downstream side effects.',
              'Also store a hash of the request payload so accidental key reuse with a different amount fails with a 422 error.',
              'If a duplicate request arrives while the first is still executing, return 409 Conflict rather than running in parallel.',
              'Equally dangerous is the dual-write bug: committing to Postgres and then calling kafka.produce in two separate steps.',
              'If the process crashes between those two lines, the database updated but downstream services never receive the event.',
              'Solve this with the Transactional Outbox: write the domain event into an outbox table inside the same ACID transaction.',
              'A relay worker polls or tails the WAL via Debezium to publish outbox rows reliably with at-least-once delivery.',
            ]),
          },
          {
            id: 'lesson-rate-limiting',
            title: 'Token Bucket Rate Limiting & Full-Jitter Backoff',
            durationSec: 15,
            videoUrl: VIDEOS.AI_BLOCKS,
            summary:
              'Smooth burst boundaries using atomic Redis Lua token buckets and spread retry storms with full jitter.',
            objectives: [
              'Contrast fixed-window boundary spikes against token-bucket burst smoothing.',
              'Explain why pure exponential backoff still causes synchronized retry waves without jitter.',
            ],
            conceptNotes: [
              {
                heading: 'Full Jitter Formula',
                body: 'If 5,000 clients fail simultaneously and all sleep `2^attempt` seconds, they wake up together in synchronized spikes. Full Jitter chooses `sleep = random(0, min(cap, base * 2^attempt))`, spreading load uniformly.',
                codeSnippet: `function fullJitterDelayMs(attempt: number, baseMs = 200, capMs = 15000): number {
  const exp = Math.min(capMs, baseMs * Math.pow(2, attempt));
  return Math.floor(Math.random() * exp);
}`,
              },
            ],
            keyTakeaways: [
              'Fixed windows permit 2x limit bursts across minute edges; sliding/token buckets prevent this.',
              'Run Redis token-bucket refills and decrements inside an atomic Lua script to prevent TOCTOU races.',
              'Apply full jitter across retry attempts to break synchronized thundering-herd spikes.',
              'Pair 429 Too Many Requests with standard Retry-After headers and client-side circuit breakers.',
            ],
            transcript: makeShortTranscript([
              'Fixed-window counters allow double the rate limit right across a minute boundary—at 12:00:59 and 12:01:01.',
              'A token bucket enforces a steady refill rate while allowing bounded short bursts up to bucket capacity.',
              'Execute token refill and decrement inside a single Redis Lua script so concurrent workers never race.',
              'On the client side, deterministic exponential backoff still creates synchronized retry waves after an outage.',
              'Full jitter randomizes sleep between zero and the exponential cap, flattening retry spikes evenly.',
              'Always emit Retry-After headers on 429 responses so well-behaved SDKs pause immediately.',
              'Pair backoff with circuit breakers that fail fast when error rates breach threshold.',
              'Next, we examine quorum overlaps and split-brain prevention with fencing tokens.',
            ]),
          },
        ],
      },
      {
        id: 'mod-sys-consensus',
        title: 'Module 2: Partition Tolerance & Quorum Consistency',
        description: 'Reason accurately about R + W > N quorums, sloppy quorums, and monotonic fencing tokens.',
        lessons: [
          {
            id: 'lesson-quorums',
            title: 'Quorum Reads, Writes & Monotonic Fencing Tokens',
            durationSec: 215,
            videoUrl: VIDEOS.RAFT_DIST,
            summary:
              'Calculate strict quorum overlap R + W > N and prevent zombie-leader corruption during GC pauses using fencing tokens.',
            objectives: [
              'Compute minimum W and R values for strict quorum consistency across N replicas.',
              'Understand why W + R > N alone does not prevent stale reads under concurrent writes or sloppy quorums.',
              'Prevent split-brain writes from paused leaders using monotonically increasing fencing tokens.',
            ],
            conceptNotes: [
              {
                heading: 'The Zombie Leader / GC Pause Failure Mode',
                body: 'Suppose Node A holds a lease lock, pauses for 12 seconds during a stop-the-world GC, its lease expires, Node B acquires the lease, and then Node A wakes up and writes to storage thinking it still holds the lock. Storage must enforce a monotonically increasing fencing token issued by the lock service—rejecting any write whose token is lower than the highest token already seen.',
                codeSnippet: `function commitWithFence(incomingToken: number, payload: string) {
  if (incomingToken < highestSeenToken) {
    throw new Error(\`Stale fencing token \${incomingToken} < \${highestSeenToken}\`);
  }
  highestSeenToken = incomingToken;
  storage.write(payload);
}`,
              },
            ],
            keyTakeaways: [
              'Strict overlap requires W + R > N, ensuring at least one replica in the read set witnessed the latest write.',
              'Read repair or anti-entropy Merkle trees synchronize lagging replicas missed during writes.',
              'Sloppy quorums trade strict linearizability for write availability during network partitions.',
              'Leases with wall-clock timeouts are unsafe alone; storage servers must check monotonic fencing tokens.',
            ],
            transcript: makeLongTranscript([
              'In a leaderless or quorum-replicated store with N nodes, asynchronous writes risk stale reads.',
              'Setting write quorum W plus read quorum R strictly greater than N guarantees at least one overlapping node.',
              'For example, with N equals 5 and W equals 3, a read quorum of R equals 3 intersects at least one up-to-date replica.',
              'Notice that if W equals 2 and R equals 2 on 5 nodes, reads can miss the latest write completely.',
              'Even with W plus R greater than N, concurrent writes or sloppy quorums during partitions can still surface stale values.',
              'Combine quorum reads with vector clocks or last-write-wins versioning plus read repair to heal lagging replicas.',
              'Now consider leader-based locks: a process can hold a valid lease, freeze for ten seconds in garbage collection, and wake up expired.',
              'If that zombie leader writes to storage without validation, it overwrites newer state from the newly elected leader.',
              'Prevent this by having the lock service issue a monotonically increasing fencing token on every lease grant.',
              'The storage engine rejects any write carrying a token smaller than the highest token already committed.',
            ]),
          },
          {
            id: 'lesson-consistent-hashing',
            title: 'Consistent Hashing & Virtual Nodes for Sharding',
            durationSec: 15,
            videoUrl: VIDEOS.SYS_ALGOS,
            summary:
              'Minimize key movement during cluster scaling from O(N) modulo rehashing to O(K/N) ring redistribution.',
            objectives: [
              'Explain why `hash(key) % numNodes` causes catastrophic cache misses when adding one shard.',
              'Balance uneven shard partitions on the hash ring using virtual nodes (vnodes).',
            ],
            conceptNotes: [
              {
                heading: 'Virtual Nodes & Skew Prevention',
                body: 'Placing each physical server at only 1 point on a 32-bit hash ring causes severe key-range imbalance with small clusters (e.g. 5 nodes). Assigning 100–200 virtual node tokens per server smooths variance to <5% and distributes rebalance load evenly across all peers if one node fails.',
                codeSnippet: `function routeKeyToNode(keyHash: number, ringTokens: Array<{ pos: number; nodeId: string }>) {
  // Binary search first clockwise token >= keyHash, wrapping around to index 0
  let lo = 0, hi = ringTokens.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ringTokens[mid].pos < keyHash) lo = mid + 1;
    else hi = mid;
  }
  return ringTokens[lo % ringTokens.length].nodeId;
}`,
              },
            ],
            keyTakeaways: [
              'Modulo hashing remaps ~80–90% of keys when cluster size N changes by 1.',
              'Consistent hashing remaps only ~K/N keys—strictly between the new node and its clockwise neighbor.',
              'Virtual nodes prevent hotspots and handle heterogeneous hardware capacities cleanly.',
              'Use binary search over sorted ring positions for O(log V) shard routing.',
            ],
            transcript: makeShortTranscript([
              'Modulo hashing keys by server count breaks completely whenever you add or remove a cache node.',
              'Changing N from 10 to 11 remaps nearly ninety percent of keys, triggering a cold-cache stampede.',
              'Consistent hashing maps both servers and keys onto a circular 32-bit or 64-bit hash ring.',
              'Each key routes to the first server token encountered moving clockwise around the ring.',
              'Adding a new node only steals keys from its immediate clockwise neighbor—roughly K divided by N keys.',
              'To avoid uneven arc lengths with few physical servers, assign 150 virtual nodes per machine.',
              'Virtual nodes also spread recovery traffic evenly across the whole fleet when one host dies.',
              'Complete the Distributed Systems Architecture Assessment to test your design instincts.',
            ]),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-distributed-sys',
        title: 'Distributed Systems Architecture Assessment',
        description: 'Test your ability to debug idempotency races, dual-write failures, jittered backoff, and quorum math.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-sys-1',
            type: 'multiple-choice',
            prompt:
              'A service commits an order row to PostgreSQL, then calls `kafka.publish("order.created")`. Under heavy load, 0.2% of committed orders never appear in Kafka. What is the clean architectural fix?',
            options: [
              { id: 'a', text: 'Wrap `kafka.publish` in a 3-attempt try/catch loop after `COMMIT`' },
              { id: 'b', text: 'Insert the event into a Postgres `outbox` table inside the same ACID transaction and relay it asynchronously' },
              { id: 'c', text: 'Call `kafka.publish` BEFORE `BEGIN` transaction so Kafka never misses it' },
              { id: 'd', text: 'Disable database indexes to reduce commit latency' },
            ],
            correctOptionId: 'b',
            explanation:
              'Retrying after COMMIT still loses events if the process crashes or OOMs right after COMMIT; publishing before COMMIT emits phantom events if Postgres rolls back. Only the Transactional Outbox commits domain data and event atomically.',
          },
          {
            id: 'q-sys-2',
            type: 'multi-select',
            prompt:
              'Which safeguards must a production Idempotency-Key middleware implement? (Select all that apply)',
            options: [
              { id: 'a', text: 'Acquiring an atomic lock/unique row insert before executing side effects' },
              { id: 'b', text: 'Comparing a hash of the incoming request payload against the stored key record' },
              { id: 'c', text: 'Returning 409 Conflict (or retrying after wait) if the original key is still IN_PROGRESS' },
              { id: 'd', text: 'Executing the payment again whenever the client retries within 5 seconds' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Atomic locking prevents concurrent races, payload hashing catches accidental key reuse with mismatched amounts, and IN_PROGRESS checks prevent double execution while the first request is still running.',
          },
          {
            id: 'q-sys-3',
            type: 'drag-to-order',
            prompt:
              'Order the sequence showing how a monotonic fencing token prevents a "zombie leader" from corrupting storage:',
            items: [
              { id: 'fz-3', text: 'Storage records token 34 and rejects Node A’s delayed write carrying token 33' },
              { id: 'fz-1', text: 'Node A acquires lock with fencing token 33, then stalls in a long GC pause' },
              { id: 'fz-2', text: 'Lease expires; Node B acquires lock with token 34 and writes to storage' },
            ],
            correctOrder: ['fz-1', 'fz-2', 'fz-3'],
            explanation:
              'Because the storage layer tracks the highest seen fencing token (34), Node A’s late write carrying older token 33 is rejected atomically.',
          },
          {
            id: 'q-sys-4',
            type: 'multiple-choice',
            prompt:
              'In a replicated key-value store with N = 5 replicas, which (W, R) configuration guarantees strict quorum overlap while tolerating up to 1 down node for writes?',
            options: [
              { id: 'a', text: 'W = 2, R = 2' },
              { id: 'b', text: 'W = 4, R = 2' },
              { id: 'c', text: 'W = 5, R = 1' },
              { id: 'd', text: 'W = 1, R = 3' },
            ],
            correctOptionId: 'b',
            explanation:
              'W = 4, R = 2 satisfies W + R = 6 > 5 AND tolerates 1 unavailable node on writes (5 - 4 = 1). W=5,R=1 fails writes if 1 node is down; W=2,R=2 and W=1,R=3 fail W + R > 5.',
          },
          {
            id: 'q-sys-5',
            type: 'multi-select',
            prompt:
              'Why is a Redis Lua script preferred over separate GET and SET calls when implementing a Token Bucket rate limiter? (Select all that apply)',
            options: [
              { id: 'a', text: 'Redis executes the Lua script atomically without interleaving other client commands' },
              { id: 'b', text: 'Eliminates time-of-check to time-of-use (TOCTOU) race conditions under concurrent requests' },
              { id: 'c', text: 'Reduces network round-trips from 2+ commands to 1 single EVALSHA call' },
              { id: 'd', text: 'Lua scripts bypass Redis memory limits permanently' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Atomic single-threaded execution of Lua in Redis prevents concurrent workers from reading the same remaining token count simultaneously and cuts round-trips.',
          },
        ],
      },
    ],
  },
  {
    id: 'algorithms-graph-theory',
    title: 'Algorithms & Graph Theory in Practice',
    subtitle: 'BFS/DFS traversal invariants, Kahn’s topological sort, Dijkstra with min-heaps, and cycle detection.',
    description:
      'Build rock-solid algorithmic intuition with real engineering applications. Learn when to choose BFS vs. DFS, why marking visited on enqueue prevents O(V^2) blowups, how Kahn’s algorithm resolves build-system DAGs and detects cycles, and when Dijkstra fails on negative edges.',
    category: 'Data Structures',
    level: 'Intermediate',
    rating: 4.8,
    enrolledCount: 15640,
    durationMinutes: 175,
    updatedAt: '2026-09-22',
    coverGradient: 'from-emerald-950 via-slate-900 to-teal-900',
    coverAccent: '#059669',
    coverMotif: 'graph-nodes',
    instructor: {
      name: 'Prof. Nadia Al-Mansoor',
      role: 'Computer Science Educator',
      company: 'Kestrel Research',
      bio: 'Nadia has taught algorithms and graph theory to over 60,000 engineers through interactive trace visualizers and production systems case studies.',
      initials: 'NA',
      coursesCount: 6,
      studentsCount: 62300,
    },
    modules: [
      {
        id: 'mod-graph-traversal',
        title: 'Module 1: Graph Representations & Traversals',
        description: 'Adjacency list complexity, BFS visited-on-enqueue invariant, and 3-color cycle detection.',
        lessons: [
          {
            id: 'lesson-bfs-dfs',
            title: 'BFS Shortest Hops & 3-State DFS Cycle Detection',
            durationSec: 200,
            videoUrl: VIDEOS.BFS_DFS,
            summary:
              'Master the BFS enqueue-visited invariant and distinguish directed cycle detection from undirected visited sets.',
            objectives: [
              'Explain why marking BFS nodes visited at dequeue time causes exponential/duplicate queueing.',
              'Use 3-color states (0 = unvisited, 1 = visiting, 2 = visited) to detect cycles in directed graphs.',
            ],
            conceptNotes: [
              {
                heading: 'The BFS Duplicate-Enqueue Trap',
                body: 'In a dense diamond graph, two parents share the same child. If you only mark `visited.add(node)` AFTER popping from the queue, both parents push the child into the queue while it waits—causing redundant work and potential memory spikes. Always mark visited immediately BEFORE pushing to the queue.',
                codeSnippet: `const visited = new Set<string>([start]);
const queue: string[] = [start];
while (queue.length > 0) {
  const curr = queue.shift()!;
  for (const next of adj.get(curr) ?? []) {
    if (!visited.has(next)) {
      visited.add(next); // MUST happen on enqueue!
      queue.push(next);
    }
  }
}`,
              },
              {
                heading: 'Directed vs. Undirected Cycle Detection',
                body: 'A single `visited` boolean suffices for undirected graphs (ignoring the immediate parent), but fails on directed DAGs like `A -> B`, `A -> C`, `C -> B` (a valid diamond, not a cycle!). Directed graphs require tracking active recursion stack (`visiting` = gray) vs. finished (`visited` = black).',
              },
            ],
            keyTakeaways: [
              'Sparse graphs belong in adjacency lists: O(V + E) space vs. O(V^2) for matrices.',
              'Mark BFS nodes visited at enqueue time, never at dequeue time.',
              'BFS finds shortest unweighted paths level by level in O(V + E) time.',
              'In directed graphs, a cycle exists iff DFS encounters a node currently in the active `visiting` state.',
            ],
            transcript: makeLongTranscript([
              'Real-world graphs—like microservice call maps or package trees—are sparse, meaning edges E are far smaller than V squared.',
              'Using an adjacency list keeps space and traversal complexity linear at O of V plus E.',
              'Breadth-First Search uses a FIFO queue to explore nodes level by level, guaranteeing shortest unweighted paths.',
              'Here is the most common BFS bug: marking a node visited when popping it instead of when pushing it.',
              'In a diamond graph, multiple parents queue the same unpopped neighbor repeatedly, wasting time and memory.',
              'Always mark visited immediately at enqueue time before pushing onto the queue.',
              'For directed graphs, a single visited boolean is not enough to detect circular dependencies accurately.',
              'Visiting node B via A and later via C is a harmless diamond DAG, not a cycle.',
              'Track three states: unvisited, currently visiting on the active call stack, and completely visited.',
              'A cycle exists if and only if DFS follows an edge into a node still marked visiting.',
            ]),
          },
          {
            id: 'lesson-topo-sort',
            title: 'Kahn’s Algorithm & Build Dependency Resolution',
            durationSec: 15,
            videoUrl: VIDEOS.DAG_TOPO,
            summary:
              'Schedule tasks with prerequisite edges in O(V + E) time and surface circular dependencies automatically.',
            objectives: [
              'Trace Kahn’s in-degree queue peeling algorithm step by step.',
              'Prove why processedCount < V implies at least one directed cycle.',
            ],
            conceptNotes: [
              {
                heading: 'Kahn’s Algorithm Complexity & Cycle Proof',
                body: 'Every vertex enters the queue at most once (when its in-degree reaches 0) and every edge is decremented once, yielding exact O(V + E) time. Nodes trapped inside any cycle always keep in-degree ≥ 1, so they never enter the queue.',
                codeSnippet: `const queue = inDegree.map((deg, v) => (deg === 0 ? v : -1)).filter((v) => v >= 0);
const order: number[] = [];
while (queue.length > 0) {
  const u = queue.shift()!;
  order.push(u);
  for (const next of adj[u]) {
    if (--inDegree[next] === 0) queue.push(next);
  }
}`,
              },
            ],
            keyTakeaways: [
              'Topological ordering exists if and only if the directed graph is acyclic (a DAG).',
              'Use Kahn’s algorithm when you want iterative queue control or parallel level batching.',
              'Processing the queue wave-by-wave reveals parallelizable build stages automatically.',
              'Checking `result.length !== numVertices` detects cycles cleanly without extra DFS state.',
            ],
            transcript: makeShortTranscript([
              'Task runners and compilers like Vite or Bazel must execute build steps without violating prerequisites.',
              'A valid topological ordering exists if and only if the dependency graph is a Directed Acyclic Graph.',
              'Kahn’s algorithm starts by counting the incoming prerequisite edges—the in-degree—of every vertex.',
              'Enqueue every vertex whose initial in-degree equals zero; these tasks can run immediately.',
              'Pop a vertex, append it to the schedule, and decrement the in-degree of each dependent neighbor.',
              'Whenever a neighbor’s in-degree drops to zero, push it into the ready queue.',
              'If the queue empties before V vertices are scheduled, the remaining nodes are trapped in a cycle.',
              'Every edge is examined once, keeping runtime strictly linear at O of V plus E.',
            ]),
          },
        ],
      },
      {
        id: 'mod-weighted-paths',
        title: 'Module 2: Weighted Shortest Paths',
        description: 'Greedy edge relaxation with binary min-heaps and negative-weight failure modes.',
        lessons: [
          {
            id: 'lesson-dijkstra',
            title: 'Dijkstra’s Shortest Path & Negative Edge Traps',
            durationSec: 220,
            videoUrl: VIDEOS.DIJKSTRA,
            summary:
              'Relax weighted edges using a binary min-heap in O((V + E) log V) time and understand why negative weights break greedy settlement.',
            objectives: [
              'Handle stale duplicate heap entries cleanly without expensive decrease-key implementations.',
              'Construct a 3-node counterexample proving why Dijkstra fails with negative edge weights.',
            ],
            conceptNotes: [
              {
                heading: 'Lazy Deletion in Binary Min-Heaps',
                body: 'Standard JavaScript/Python heaps lack O(log V) `decreaseKey`. Instead, push a new `(newDist, neighbor)` pair whenever a shorter path is found, and skip popped entries where `poppedDist > dist[u]`. Space stays O(E) and runtime stays O((V + E) log V).',
                codeSnippet: `while (!minHeap.isEmpty()) {
  const [d, u] = minHeap.pop();
  if (d > dist[u]) continue; // skip stale heap entry cleanly
  for (const [v, w] of adj[u]) {
    if (d + w < dist[v]) {
      dist[v] = d + w;
      minHeap.push([dist[v], v]);
    }
  }
}`,
              },
            ],
            keyTakeaways: [
              'Dijkstra assumes all edge weights >= 0 so settled nodes can never be improved later.',
              'Skip stale min-heap entries with `if (d > dist[u]) continue;` for clean O((V + E) log V) code.',
              'Adding a constant offset to negative edges corrupts shortest paths by penalizing edge counts.',
              'Use Bellman-Ford (O(VE)) when edges can have negative weights or to detect negative cycles.',
            ],
            transcript: makeLongTranscript([
              'When edges carry latencies, costs, or distances, hop-count BFS no longer finds the cheapest route.',
              'Dijkstra’s algorithm greedily settles the unvisited node with the smallest tentative distance from source.',
              'Store frontier candidates in a binary min-heap keyed by cumulative distance.',
              'Since standard heaps lack an efficient decrease-key operation, simply push the improved distance onto the heap.',
              'When popping from the heap, check if the popped distance exceeds the already recorded best distance for that node.',
              'If it is larger, it is a stale entry from an earlier path—discard it immediately and continue.',
              'This lazy deletion pattern keeps runtime at O of V plus E times log V with simple code.',
              'Crucially, Dijkstra relies on one invariant: once a node is popped, its shortest path is final.',
              'A negative edge weight breaks that invariant because a later longer path could dip down below an already settled node.',
              'Whenever negative weights exist, use Bellman-Ford or SPFA instead of Dijkstra.',
            ]),
          },
          {
            id: 'lesson-union-find-mst',
            title: 'Disjoint Set (Union-Find) & Kruskal’s MST',
            durationSec: 15,
            videoUrl: VIDEOS.UNION_FIND,
            summary:
              'Maintain dynamic connected components in near-constant O(α(N)) amortized time with path compression and union by rank.',
            objectives: [
              'Combine path compression in `find()` with union by rank/size to achieve inverse-Ackermann amortized complexity.',
              'Detect cycles in undirected edge streams incrementally before building Kruskal’s Minimum Spanning Tree.',
            ],
            conceptNotes: [
              {
                heading: 'Path Compression + Union by Rank',
                body: 'Without union by rank or path compression, a sequence of unions can degenerate into a skewed linked list of height O(N). Combining both flattens tree paths lazily on every `find(x)` lookup so practical depth rarely exceeds 4.',
                codeSnippet: `function find(parent: number[], x: number): number {
  if (parent[x] !== x) {
    parent[x] = find(parent, parent[x]); // path compression
  }
  return parent[x];
}`,
              },
            ],
            keyTakeaways: [
              'Union-Find answers dynamic connectivity ("are u and v connected?") in ~O(1) amortized time.',
              'Pair path compression with union by rank/size so tree depth stays near-constant.',
              'Kruskal’s MST sorts edges by weight and adds each edge iff `find(u) !== find(v)`.',
              'Use Union-Find for undirected connectivity/cycle detection; use 3-color DFS or Kahn’s for directed graphs.',
            ],
            transcript: makeShortTranscript([
              'Repeatedly running BFS to test whether two nodes share a component wastes O of V plus E per query.',
              'Disjoint Set Union tracks dynamic connected components with parent pointers in near-constant amortized time.',
              'Path compression flattens ancestor chains directly to the root inside every recursive find call.',
              'Pairing path compression with union by rank keeps trees shallow across millions of merges.',
              'In Kruskal’s Minimum Spanning Tree algorithm, first sort all edges by ascending weight.',
              'Scan edges in order and add an edge to the tree if and only if its endpoints have distinct roots.',
              'Once V minus 1 edges are accepted, all nodes are connected at minimum total cost.',
              'Test your graph theory and algorithm skills in the module quiz next.',
            ]),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-graph-theory',
        title: 'Algorithms & Graph Theory Quiz',
        description: 'Test your ability to spot BFS/DFS edge-case bugs, trace Kahn’s algorithm, and analyze Dijkstra invariants.',
        timeLimitSec: 180,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-graph-1',
            type: 'multiple-choice',
            prompt:
              'Consider a directed graph with edges `A → B`, `A → C`, and `C → B`. If you run DFS with only a single boolean `visited` set and flag a cycle whenever hitting an already-visited node, what happens?',
            options: [
              { id: 'a', text: 'It correctly detects that the graph is a valid DAG' },
              { id: 'b', text: 'It falsely reports a cycle when reaching B a second time via C, even though B already finished earlier' },
              { id: 'c', text: 'It enters an infinite loop on node A' },
              { id: 'd', text: 'It produces a topological sort in O(V^2) time' },
            ],
            correctOptionId: 'b',
            explanation:
              'Cross-edges/forward-edges to already-completed nodes in a directed diamond are NOT cycles. Directed cycle detection requires 3 states (`unvisited`, `visiting`, `visited`) and only flags a cycle when hitting a `visiting` ancestor.',
          },
          {
            id: 'q-graph-2',
            type: 'drag-to-order',
            prompt: 'Order the steps of Kahn’s Topological Sort algorithm from initialization to cycle verification:',
            items: [
              { id: 'kahn-3', text: 'Pop a vertex, append to schedule, and decrement each neighbor’s in-degree' },
              { id: 'kahn-1', text: 'Compute initial in-degree count for every vertex across all directed edges' },
              { id: 'kahn-4', text: 'Confirm scheduled count equals V (otherwise a directed cycle exists)' },
              { id: 'kahn-2', text: 'Enqueue all vertices starting with in-degree == 0' },
            ],
            correctOrder: ['kahn-1', 'kahn-2', 'kahn-3', 'kahn-4'],
            explanation:
              'Compute in-degrees first, seed the queue with 0-in-degree roots, iteratively peel vertices while decrementing neighbors (enqueueing newly 0-in-degree nodes), and verify all V vertices were processed.',
          },
          {
            id: 'q-graph-3',
            type: 'multi-select',
            prompt:
              'Which statements about Dijkstra’s algorithm with a binary min-heap are accurate? (Select all that apply)',
            options: [
              { id: 'a', text: 'Requires all edge weights to be non-negative (w >= 0)' },
              { id: 'b', text: 'Lazy deletion (`if (d > dist[u]) continue`) achieves O((V + E) log V) without decrease-key' },
              { id: 'c', text: 'Can be fixed for negative weights simply by adding +100 to every edge weight' },
              { id: 'd', text: 'Relaxes outgoing edges only when a path strictly improves `dist[v]`' },
            ],
            correctOptionIds: ['a', 'b', 'd'],
            explanation:
              'Adding a constant +100 to every edge penalizes paths with more edges disproportionately and changes which path is shortest! Non-negative weights, lazy deletion, and strict relaxation are true.',
          },
          {
            id: 'q-graph-4',
            type: 'multiple-choice',
            prompt:
              'In Breadth-First Search (BFS), why must a neighbor be marked `visited` BEFORE pushing it onto the queue rather than after popping it?',
            options: [
              { id: 'a', text: 'Because JavaScript arrays throw if unvisited strings are pushed' },
              { id: 'b', text: 'To prevent multiple parents from enqueueing the same unpopped node multiple times' },
              { id: 'c', text: 'Because popping from a queue does not preserve FIFO order' },
              { id: 'd', text: 'To turn BFS into Depth-First Search' },
            ],
            correctOptionId: 'b',
            explanation:
              'If marked only upon dequeue, multiple neighbors at depth `d` can enqueue the same node at depth `d+1`, inflating queue size and redundant relaxations.',
          },
          {
            id: 'q-graph-5',
            type: 'multiple-choice',
            prompt:
              'You want to schedule parallel build stages where tasks with no remaining prerequisites run together in batches. Which algorithm naturally groups tasks into parallel execution waves?',
            options: [
              { id: 'a', text: 'Kahn’s BFS-style topological sort processing queue size per wave' },
              { id: 'b', text: 'Prim’s Minimum Spanning Tree' },
              { id: 'c', text: 'Floyd-Warshall all-pairs shortest path' },
              { id: 'd', text: 'Binary search on edge weights' },
            ],
            correctOptionId: 'a',
            explanation:
              'Processing Kahn’s queue level-by-level (`const waveSize = queue.length`) yields exact parallel execution batches where every dependency is satisfied by prior waves.',
          },
        ],
      },
    ],
  },
  {
    id: 'design-systems-typography',
    title: 'Design Systems & Accessible Typography',
    subtitle: 'WCAG AA contrast math, tabular numerals, focus management, and single-elevation layout systems.',
    description:
      'Bridge visual craft and frontend accessibility engineering. Build disciplined design token hierarchies, eliminate numeric jitter with tabular-nums, engineer keyboard-safe focus rings and dual-coded status signals, and replace card-in-card clutter with structural whitespace.',
    category: 'UI/UX',
    level: 'Beginner',
    rating: 4.9,
    enrolledCount: 13410,
    durationMinutes: 140,
    updatedAt: '2026-11-10',
    coverGradient: 'from-amber-950 via-stone-900 to-slate-900',
    coverAccent: '#D97706',
    coverMotif: 'typographic-planes',
    instructor: {
      name: 'Clara Lindqvist',
      role: 'Design Systems Lead',
      company: 'Nordic Type Foundry',
      bio: 'Clara specializes in editorial web typography, WCAG compliance audits, and multi-brand design token pipelines for engineering teams.',
      initials: 'CL',
      coursesCount: 3,
      studentsCount: 24900,
    },
    modules: [
      {
        id: 'mod-ui-type',
        title: 'Module 1: Typographic Hierarchy & Accessibility Contrast',
        description: 'Readable prose measures, tabular alignment, and WCAG AA non-color signaling.',
        lessons: [
          {
            id: 'lesson-type-scale',
            title: 'Fluid Type Scales & Tabular Numeral Alignment',
            durationSec: 175,
            videoUrl: VIDEOS.CSS_GRID,
            summary:
              'Optimize reading comfort with 65–75ch line measures, balanced display wrapping, and non-jittering tabular numerals.',
            objectives: [
              'Prevent horizontal layout jitter in live timers and metrics using `tabular-nums`.',
              'Prevent orphan trailing words in multi-line headings with `text-wrap: balance`.',
            ],
            conceptNotes: [
              {
                heading: 'Why Proportional Numerals Jitter in Timers',
                body: 'In proportional fonts, the digit `1` is noticeably narrower than `8` or `0`. Every time a countdown ticks from `00:21` to `00:20`, the entire label shifts horizontally by 3–4 pixels. Applying `font-variant-numeric: tabular-nums` forces equal advance widths across digits `0–9`.',
                codeSnippet: `.timer-readout {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}`,
              },
            ],
            keyTakeaways: [
              'Keep prose containers constrained to 65–75ch (`max-w-2xl`) for effortless scanning.',
              'Apply `tabular-nums` to all timers, financial figures, table columns, and completion percentages.',
              'Limit each view to 2 complementary weights (400 Regular and 600 SemiBold) for crisp hierarchy.',
              'Use `text-wrap: balance` on headings to eliminate single-word orphan lines.',
            ],
            transcript: makeLongTranscript([
              'Typography carries most of the hierarchy in analytical tools, learning platforms, and technical documentation.',
              'Start by constraining body prose lines to roughly sixty-five to seventy-five characters per line.',
              'Lines wider than ninety characters force the reader’s eye to hunt when snapping back to the left margin.',
              'For hero and section headings, add CSS text-wrap balance so the browser distributes lines evenly without orphan words.',
              'Now look at live countdown timers, video timestamps, and quiz percentage columns.',
              'Proportional digits vary in width—a 1 is much narrower than an 8—causing ticking timers to jitter left and right.',
              'Enable font-variant-numeric tabular-nums so every digit occupies an identical horizontal cell.',
              'Vertical columns of numbers in dashboards immediately snap into crisp alignment.',
              'Keep font weights disciplined at Regular 400 and SemiBold 600 rather than mixing four competing weights.',
              'In the next lesson, we examine WCAG AA contrast math and accessible non-color state encoding.',
            ]),
          },
          {
            id: 'lesson-a11y-contrast',
            title: 'WCAG AA Contrast & Non-Color State Signaling',
            durationSec: 15,
            videoUrl: VIDEOS.WCAG_POUR,
            summary:
              'Meet 4.5:1 contrast ratios, preserve `:focus-visible` outlines, and pair semantic hues with icons and text.',
            objectives: [
              'Distinguish 4.5:1 normal-text contrast from 3:1 large-text/UI-component contrast under WCAG 2.1 AA.',
              'Use `:focus-visible` instead of `:focus` so keyboard users get clear rings without mouse-click artifacts.',
            ],
            conceptNotes: [
              {
                heading: 'Dual-Coded Status Design',
                body: 'Never signal success, warning, or error by color alone (e.g., a bare green or red dot). Always pair color with an explicit glyph (`CheckCircle2`, `AlertTriangle`) and text (`"Passed"`, `"Incorrect"`), making the state unambiguous for color-blind users and screen readers.',
                codeSnippet: `button:focus-visible {
  outline: 2px solid #0284c7;
  outline-offset: 2px;
}`,
              },
            ],
            keyTakeaways: [
              'Normal text needs >= 4.5:1 contrast; large text (>=18pt or 14pt bold) and UI borders need >= 3:1.',
              'Pair semantic colors with explicit icons and status labels so color-blind users never guess.',
              'Never write `outline: none` without providing a high-contrast `:focus-visible` ring.',
              'Minimum touch targets: 40x40px on desktop, 44x44px on mobile.',
            ],
            transcript: makeShortTranscript([
              'WCAG AA requires at least a 4.5 to 1 contrast ratio for normal body text and 3 to 1 for large headings.',
              'Light gray placeholder text on white backgrounds frequently fails contrast audits at under 2.5 to 1.',
              'Never communicate pass, warning, or error states through color alone—around 1 in 12 men have color vision deficiency.',
              'Always pair emerald or rose states with explicit icons and clear text labels like Passed or Time Low.',
              'Never strip focus outlines globally with outline none; use focus-visible rings for keyboard navigators.',
              'Ensure interactive buttons and mobile nav targets meet at least 44 by 44 pixels.',
              'Keep static metadata like category names as clean inline text rather than noisy pill capsules.',
              'Clear visual hierarchy makes dense interfaces calm and effortless to scan.',
            ]),
          },
        ],
      },
      {
        id: 'mod-ui-tokens',
        title: 'Module 2: Token Architecture & Layout Discipline',
        description: 'Single-elevation surfaces, container padding math, and hairline separation.',
        lessons: [
          {
            id: 'lesson-whitespace-elevation',
            title: 'Whitespace Hierarchy Over Nested Cards',
            durationSec: 180,
            videoUrl: VIDEOS.CSS_GRID,
            summary:
              'Replace nested rounded-box clutter with single-elevation surfaces, 1px hairline dividers, and nested radius math.',
            objectives: [
              'Apply the 60-30-10 surface/accent color budget consistently.',
              'Calculate concentric inner border radii (`r_inner = r_outer - padding`).',
            ],
            conceptNotes: [
              {
                heading: 'Concentric Border Radius Math',
                body: 'When a child element with `rounded-xl` (12px) sits inside a parent with `rounded-xl` (12px) and `p-4` (16px), the corners look pinched. Keep inner radii smaller (`rounded-lg`, 8px) or separate internal groups with hairline `border-t border-slate-100` dividers instead of nested cards.',
                codeSnippet: `.outer-card {
  border-radius: 16px;
  padding: 8px;
}
.inner-banner {
  border-radius: calc(16px - 8px); /* concentric 8px radius */
}`,
              },
            ],
            keyTakeaways: [
              'Limit screens to 1 level of card elevation; separate internal sections with whitespace and 1px dividers.',
              'Allocate 60% neutral canvas, 30% structural card/border surfaces, and 10% focal CTA accents.',
              'Compute concentric inner border radii via `r_inner = r_outer - padding`.',
              'Keep container outer padding >= inner gap between children.',
            ],
            transcript: makeLongTranscript([
              'Nesting rounded bordered boxes inside larger rounded boxes creates visual noise and wastes screen space.',
              'Follow a single-elevation rule: use one crisp card level sitting cleanly on the neutral canvas.',
              'Inside a card, separate metadata, descriptions, and footer actions with generous whitespace or 1px hairline dividers.',
              'Keep outer container padding at least as large as the inner spacing between sibling elements.',
              'When nesting an inner surface, subtract padding from outer radius so corners remain concentric rather than pinched.',
              'Apply the 60-30-10 color budget: sixty percent neutral backdrop, thirty percent structural surfaces, ten percent accent.',
              'Reserve bright focal accents strictly for primary CTAs, active tabs, and focus indicators.',
              'Respect prefers-reduced-motion and settle routine hover micro-interactions within 150 to 200 milliseconds.',
              'Animate only GPU-composited transform and opacity properties to avoid layout reflows.',
              'Complete the Design Systems quiz to verify your visual engineering principles.',
            ]),
          },
          {
            id: 'lesson-responsive-container-grid',
            title: 'Intrinsic CSS Grid, Subgrid & Container Queries',
            durationSec: 15,
            videoUrl: VIDEOS.CONTAINER_Q,
            summary:
              'Build cards that adapt to their parent slot via `@container` queries and align sibling footers cleanly with CSS Subgrid.',
            objectives: [
              'Explain why `container-type: inline-size` preserves natural text height while `size` collapses boxes.',
              'Align uneven card descriptions and footers across multi-column rows with `grid-template-rows: subgrid`.',
            ],
            conceptNotes: [
              {
                heading: 'Overflow-Safe Intrinsic Grid',
                body: 'Using `repeat(auto-fit, minmax(320px, 1fr))` overflows horizontally on a 300px viewport! Wrap the minimum track in `min(100%, 320px)` so narrow viewports stay zero-scroll.',
                codeSnippet: `.catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 1.5rem;
}`,
              },
            ],
            keyTakeaways: [
              'Always choose `container-type: inline-size` over `size` for auto-height text cards.',
              'Pair `minmax(min(100%, 320px), 1fr)` to prevent horizontal overflow on narrow phones.',
              'Use CSS Subgrid on card row tracks so sibling headers and footers align horizontally.',
              'Keep routine UI motion between 100–200ms on GPU `transform`/`opacity` respecting `prefers-reduced-motion`.',
            ],
            transcript: makeShortTranscript([
              'Viewport media queries break when a reusable card moves from a wide grid into a narrow sidebar.',
              'CSS Container Queries let components adapt to their parent container width using container-type inline-size.',
              'Avoid container-type size on auto-height cards because block containment collapses height to zero.',
              'Wrap intrinsic grid minimums with min(100%, 320px) so tiny phone screens never scroll horizontally.',
              'Use CSS Subgrid on card row tracks so titles, summaries, and action footers align across rows.',
              'Keep micro-interaction transitions crisp between 100 and 200 milliseconds on transform and opacity.',
              'Respect prefers-reduced-motion by disabling sliding translations for sensitive users.',
              'Finish the Design Systems & Accessibility Quiz to confirm your UI engineering mastery.',
            ]),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-design-systems',
        title: 'Design Systems & Accessibility Quiz',
        description: 'Validate your command of WCAG contrast ratios, tabular numerals, focus rings, and spatial geometry.',
        timeLimitSec: 180,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-ui-1',
            type: 'multiple-choice',
            prompt:
              'Why should countdown timers and dashboard metrics use `font-variant-numeric: tabular-nums`?',
            options: [
              { id: 'a', text: 'It automatically converts timestamps into UTC ISO strings' },
              { id: 'b', text: 'It assigns uniform horizontal width to digits 0–9 so live-updating values do not jitter horizontally' },
              { id: 'c', text: 'It increases font contrast to 7:1 automatically' },
              { id: 'd', text: 'It prevents browser font-family fallbacks' },
            ],
            correctOptionId: 'b',
            explanation:
              'Tabular figures give every digit an identical horizontal cell width, preventing adjacent icons or labels from shifting left and right each second.',
          },
          {
            id: 'q-ui-2',
            type: 'multi-select',
            prompt:
              'Which practices meet WCAG 2.1 AA accessibility standards for keyboard and low-vision users? (Select all that apply)',
            options: [
              { id: 'a', text: 'Pairing semantic red/green states with explicit icons and text labels' },
              { id: 'b', text: 'Using `:focus-visible` rings instead of stripping outlines with `outline: none`' },
              { id: 'c', text: 'Maintaining at least 4.5:1 contrast for normal body text and 44px mobile touch targets' },
              { id: 'd', text: 'Relying solely on a 6px colored dot to indicate quiz pass or fail status' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Dual-coded status cues, visible keyboard focus indicators, and >=4.5:1 contrast/44px touch targets are WCAG pillars; bare color dots fail non-color-perception requirements.',
          },
          {
            id: 'q-ui-3',
            type: 'drag-to-order',
            prompt: 'Order the 60-30-10 color budget from largest visual area to smallest focal accent:',
            items: [
              { id: 'col-2', text: '30% Structural surfaces, card backdrops, and hairline borders' },
              { id: 'col-3', text: '10% High-intent focal accents on primary actions and active states' },
              { id: 'col-1', text: '60% Dominant neutral canvas background' },
            ],
            correctOrder: ['col-1', 'col-2', 'col-3'],
            explanation:
              '60% neutral canvas establishes calm reading space, 30% structural surfaces group information, and 10% accent concentrates attention on primary actions.',
          },
          {
            id: 'q-ui-4',
            type: 'multiple-choice',
            prompt:
              'An outer card has `border-radius: 16px` and `padding: 8px`. What inner `border-radius` creates concentric visual geometry for a nested banner?',
            options: [
              { id: 'a', text: '24px' },
              { id: 'b', text: '8px (r_outer - padding)' },
              { id: 'c', text: '16px' },
              { id: 'd', text: '0px only' },
            ],
            correctOptionId: 'b',
            explanation:
              'Concentric curves satisfy `r_inner = r_outer - padding` (`16px - 8px = 8px`), avoiding uneven corner gaps.',
          },
          {
            id: 'q-ui-5',
            type: 'multiple-choice',
            prompt:
              'Which CSS properties animate purely on the GPU compositor without triggering layout or paint recalculations?',
            options: [
              { id: 'a', text: 'width and height' },
              { id: 'b', text: 'margin-top and padding-left' },
              { id: 'c', text: 'transform and opacity' },
              { id: 'd', text: 'top and border-width' },
            ],
            correctOptionId: 'c',
            explanation:
              'Animating `transform` and `opacity` skips layout reflow and paint stages, keeping UI transitions at 60fps.',
          },
        ],
      },
    ],
  },
  {
    id: 'typescript-browser-internals',
    title: 'Modern TypeScript & Browser Internals',
    subtitle: 'Discriminated unions, event loop microtask draining, IntersectionObserver, and safe unknown parsing.',
    description:
      'Write production TypeScript grounded in V8 and browser event-loop execution. Replace fragile boolean flag bags with exhaustively checked discriminated unions, understand microtask vs. macrotask scheduling, and build smooth 60fps IntersectionObserver scrolling.',
    category: 'Web Development',
    level: 'Beginner',
    rating: 4.7,
    enrolledCount: 16800,
    durationMinutes: 155,
    updatedAt: '2026-08-19',
    coverGradient: 'from-blue-950 via-slate-900 to-indigo-950',
    coverAccent: '#2563EB',
    coverMotif: 'compiler-waves',
    instructor: {
      name: 'David Morales',
      role: 'Staff TypeScript Engineer',
      company: 'WebCore Guild',
      bio: 'David maintains high-performance browser SDKs and teaches strict type-level modeling, runtime validation, and frame-budget engineering.',
      initials: 'DM',
      coursesCount: 4,
      studentsCount: 35600,
    },
    modules: [
      {
        id: 'mod-ts-types',
        title: 'Module 1: Type Narrowing & Event Loop Execution',
        description: 'Eliminate impossible states at compile time and predict async callback timing.',
        lessons: [
          {
            id: 'lesson-discriminated-unions',
            title: 'Modeling State Machines with Discriminated Unions',
            durationSec: 195,
            videoUrl: VIDEOS.TYPESCRIPT,
            summary:
              'Replace contradictory boolean flag bags with tagged unions verified exhaustively at compile time via `never`.',
            objectives: [
              'Design tagged union types that make invalid state combinations unrepresentable.',
              'Enforce exhaustiveness checking in `switch` blocks with an `assertNever` helper.',
            ],
            conceptNotes: [
              {
                heading: 'Making Impossible States Unrepresentable',
                body: 'An interface `{ loading: boolean; error?: string; data?: User }` permits `{ loading: true, error: "500", data: user }` simultaneously. A discriminated union ties each payload strictly to its `status` tag.',
                codeSnippet: `type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: T };

function assertNever(x: never): never {
  throw new Error('Unhandled variant: ' + String(x));
}`,
              },
            ],
            keyTakeaways: [
              'Prefer discriminated unions over overlapping optional fields + boolean flags.',
              'Narrow variants via `switch (state.status)` so every branch gets exact payload types.',
              'Use `unknown` (not `any`) for `JSON.parse` results and validate fields before use.',
              'Adding an `assertNever` default branch forces the compiler to catch missing cases later.',
            ],
            transcript: makeLongTranscript([
              'Boolean flag bags like isLoading, isError, and hasData inevitably create impossible runtime combinations.',
              'What should the UI render when both isLoading and error are accidentally true at the same time?',
              'Discriminated unions eliminate those impossible states directly in the TypeScript compiler.',
              'Give every variant a literal discriminant field such as status equal to loading, error, or ready.',
              'Only the error variant carries a message string, and only the ready variant carries the data payload.',
              'When you switch on state.status, TypeScript narrows every branch automatically without unsafe type casts.',
              'Add a default branch calling an assertNever helper typed with parameter x colon never.',
              'If a teammate adds a refreshing status next month, TypeScript flags every unhandled switch immediately.',
              'At JSON boundaries like localStorage, type parsed values as unknown rather than any.',
              'Validate required fields defensively before trusting stored JSON inside your UI components.',
            ]),
          },
          {
            id: 'lesson-event-loop',
            title: 'Event Loop, Microtasks & RequestAnimationFrame',
            durationSec: 15,
            videoUrl: VIDEOS.EVENT_LOOP,
            summary:
              'Predict exact execution order across synchronous stacks, Promise microtasks, rAF callbacks, and macrotasks.',
            objectives: [
              'Trace why Promise.then callbacks always run before setTimeout(fn, 0).',
              'Prevent UI freezes caused by recursive microtask starvation.',
            ],
            conceptNotes: [
              {
                heading: 'Microtask Draining Rule',
                body: 'Before yielding to layout/paint or the next `setTimeout` macrotask, the JS engine drains the ENTIRE microtask queue—including any new microtasks queued during draining. An unbounded recursive `Promise.resolve().then(...)` freezes the browser tab completely.',
                codeSnippet: `console.log('1: sync');
setTimeout(() => console.log('4: macrotask'), 0);
Promise.resolve().then(() => console.log('3: microtask'));
console.log('2: sync');`,
              },
            ],
            keyTakeaways: [
              'Order: current call stack → all queued microtasks → rAF/paint (when due) → next macrotask.',
              'Drive frame-accurate timers or charts with `requestAnimationFrame` and cancel on unmount.',
              'Use frame delta time `dt` so animations run identically on 60Hz and 120Hz screens.',
              'Never schedule infinite recursive microtasks; yield with macrotasks/rAF.',
            ],
            transcript: makeShortTranscript([
              'Browser JavaScript runs on a single main thread coordinated by the event loop.',
              'When the synchronous call stack empties, the engine drains every queued Promise microtask first.',
              'Even setTimeout with zero milliseconds waits until all microtasks and due paint frames finish.',
              'Beware of recursive microtasks: queuing promises inside promises starves rendering completely.',
              'For 60fps canvas fallbacks or charts, schedule updates inside requestAnimationFrame.',
              'Compute delta time between frame timestamps so playback speed stays consistent across 60Hz and 120Hz displays.',
              'Always cancel animation frame IDs and interval timers inside React cleanup functions.',
              'Next, we replace expensive scroll listeners with off-thread IntersectionObserver.',
            ]),
          },
        ],
      },
      {
        id: 'mod-ts-dom',
        title: 'Module 2: Modern Browser Observers',
        description: 'Zero-jank infinite scroll and lazy loading with IntersectionObserver.',
        lessons: [
          {
            id: 'lesson-intersection-observer',
            title: 'IntersectionObserver for Infinite Scroll & Lazy Media',
            durationSec: 165,
            videoUrl: VIDEOS.EVENT_LOOP,
            summary:
              'Detect sentinel visibility asynchronously without layout-thrashing `getBoundingClientRect` scroll handlers.',
            objectives: [
              'Avoid forced synchronous layouts (layout thrashing) inside hot scroll loops.',
              'Use `rootMargin` to prefetch the next catalog page smoothly before reaching bottom.',
            ],
            conceptNotes: [
              {
                heading: 'Prefetching via rootMargin',
                body: 'Setting `rootMargin: "160px"` expands the observer’s intersection box 160px below the viewport, triggering the next batch before the user hits the footer and experiences a stall.',
                codeSnippet: `const observer = new IntersectionObserver(
  ([entry]) => {
    if (entry?.isIntersecting) loadNextBatch();
  },
  { rootMargin: '160px' }
);
observer.observe(sentinelEl);`,
              },
            ],
            keyTakeaways: [
              'Always call `observer.disconnect()` in cleanup to prevent memory leaks.',
              'Set a positive `rootMargin` (e.g. `160px`) to prefetch before the user hits bottom.',
              'Pair IntersectionObserver with a manual "Load More" button fallback for keyboard/screen-reader accessibility.',
              'Never read `offsetTop` or `getBoundingClientRect` inside unthrottled scroll handlers.',
            ],
            transcript: makeLongTranscript([
              'Calling getBoundingClientRect inside a raw window scroll listener forces synchronous browser layout calculations.',
              'Doing that sixty times per second causes visible scroll stutter on mid-range laptops and mobile devices.',
              'IntersectionObserver moves visibility checks off the hot scroll loop onto the browser’s compositor pipeline.',
              'Place a lightweight sentinel element below your course grid and observe when it enters the viewport.',
              'Use rootMargin such as 120 pixels to start loading the next batch just before the learner reaches the bottom.',
              'Always provide an accessible Load More button or Paginated mode toggle alongside infinite scroll.',
              'Keyboard users navigating to footer links struggle when infinite scroll continuously pushes the footer downward.',
              'Remember to disconnect the observer inside useEffect cleanup whenever filters change or the page unmounts.',
              'Notice how clean observer lifecycle management keeps memory flat across long browsing sessions.',
              'Take the TypeScript & Browser Internals quiz to test your runtime intuition.',
            ]),
          },
          {
            id: 'lesson-runtime-validation',
            title: 'Defending Runtime Boundaries with Unknown & Try/Catch',
            durationSec: 15,
            videoUrl: VIDEOS.TYPESCRIPT,
            summary:
              'Prevent silent crashes from corrupted localStorage, API drift, and private-mode quota exceptions.',
            objectives: [
              'Type parsed external JSON as `unknown` instead of `any` and validate shapes defensively.',
              'Wrap `localStorage.getItem`/`setItem` calls in `try/catch` blocks with clean seed recovery.',
            ],
            conceptNotes: [
              {
                heading: 'Why `JSON.parse` Needs Runtime Guards',
                body: 'TypeScript types vanish at compile time—`JSON.parse(raw) as UserState` only silences the compiler without checking runtime fields. If an old schema key lacks an array field, `.map()` throws `TypeError` in production unless validated against `Array.isArray` and `typeof`.',
                codeSnippet: `function readSafeState(key: string): LearnerState {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return createSeedState();
    const parsed: unknown = JSON.parse(raw);
    return sanitizeState(parsed);
  } catch {
    return createSeedState();
  }
}`,
              },
            ],
            keyTakeaways: [
              'Never cast `JSON.parse()` directly with `as MyType`; parse as `unknown` and sanitize fields.',
              'Verify arrays with `Array.isArray` and numbers with `Number.isFinite` before rendering.',
              'Version storage keys (e.g., `_v3`) when schema shapes evolve so stale data recovers cleanly.',
              'Wrap all Web Storage calls in `try/catch` to survive Safari private-mode or storage quota errors.',
            ],
            transcript: makeShortTranscript([
              'TypeScript interfaces exist strictly at compile time and disappear completely in browser bundles.',
              'Casting JSON.parse output with the as keyword gives false safety when stored data changes shape.',
              'Always type parsed JSON from localStorage or network responses as unknown first.',
              'Write a dedicated sanitizer that verifies primitive types, finite numbers, and Array.isArray checks.',
              'If required fields are missing or corrupted, recover gracefully using a clean seed state.',
              'Wrap every localStorage read, write, and remove call inside defensive try/catch blocks.',
              'Version storage keys whenever your schema evolves so legacy cached data never crashes new UI code.',
              'Complete the TypeScript & Browser Internals Quiz to verify these runtime patterns.',
            ]),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-ts-internals',
        title: 'TypeScript & Browser Internals Quiz',
        description: 'Test your grasp of discriminated unions, microtask ordering, unknown validation, and observers.',
        timeLimitSec: 180,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-ts-1',
            type: 'multiple-choice',
            prompt:
              'What exact output order does `console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);` produce?',
            options: [
              { id: 'a', text: '1, 2, 3, 4' },
              { id: 'b', text: '1, 4, 2, 3' },
              { id: 'c', text: '1, 4, 3, 2' },
              { id: 'd', text: '1, 3, 4, 2' },
            ],
            correctOptionId: 'c',
            explanation:
              'Synchronous code logs 1 and 4 first; then the microtask queue drains (logging 3); finally the next macrotask from setTimeout runs (logging 2).',
          },
          {
            id: 'q-ts-2',
            type: 'drag-to-order',
            prompt: 'Order the browser event-loop phases after a synchronous script finishes:',
            items: [
              { id: 'ev-3', text: 'Dequeue and run the next scheduled macrotask (e.g. setTimeout)' },
              { id: 'ev-1', text: 'Drain the entire microtask queue (Promise callbacks)' },
              { id: 'ev-2', text: 'Run requestAnimationFrame callbacks and layout/paint if frame is due' },
            ],
            correctOrder: ['ev-1', 'ev-2', 'ev-3'],
            explanation:
              'Microtasks always drain completely after the current stack before rendering/rAF and before the next macrotask.',
          },
          {
            id: 'q-ts-3',
            type: 'multi-select',
            prompt:
              'Why is `unknown` strictly safer than `any` for `const parsed: unknown = JSON.parse(raw)`? (Select all that apply)',
            options: [
              { id: 'a', text: 'TypeScript forbids property access on `unknown` until runtime type narrowing proves the shape' },
              { id: 'b', text: 'Prevents silent runtime crashes when corrupted localStorage JSON is missing arrays or numbers' },
              { id: 'c', text: '`any` propagates unchecked across downstream functions and disables type safety' },
              { id: 'd', text: '`unknown` automatically encrypts localStorage strings' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              '`unknown` forces explicit runtime checks (typeof, Array.isArray) before reading properties, whereas `any` bypasses the type checker entirely.',
          },
          {
            id: 'q-ts-4',
            type: 'multiple-choice',
            prompt:
              'Why does adding `assertNever(state)` inside a `switch (state.status)` default branch catch future bugs?',
            options: [
              { id: 'a', text: 'If a new union variant is added later, TypeScript throws a compile error because the new variant is not assignable to `never`' },
              { id: 'b', text: 'It strips dead CSS rules during production builds' },
              { id: 'c', text: 'It converts runtime exceptions into silent no-ops' },
              { id: 'd', text: 'It memoizes the switch statement automatically' },
            ],
            correctOptionId: 'a',
            explanation:
              'Exhaustive narrowing reduces all handled cases to `never`; any unhandled union member fails assignment to `never` at compile time.',
          },
          {
            id: 'q-ts-5',
            type: 'multiple-choice',
            prompt:
              'Why should an infinite-scroll implementation using `IntersectionObserver` still offer a Paginated mode or "Load More" button?',
            options: [
              { id: 'a', text: 'IntersectionObserver only works on Safari' },
              { id: 'b', text: 'Pure auto-loading infinite scroll makes footer links unreachable for keyboard users and breaks predictable page-number sharing' },
              { id: 'c', text: 'IntersectionObserver blocks CSS Grid rendering' },
              { id: 'd', text: 'Browsers limit IntersectionObserver to 2 elements' },
            ],
            correctOptionId: 'b',
            explanation:
              'Keyboard/assistive users cannot easily reach footer controls when content endlessly appends, and paginated URLs/controls support jumping back to specific pages.',
          },
        ],
      },
    ],
  },
  {
    id: 'neural-networks-from-scratch',
    title: 'Neural Networks from Scratch',
    subtitle: 'Reverse-mode autograd, residual gradient highways, scaled dot-product attention, and AdamW stability.',
    description:
      'Demystify deep learning internals mathematically and programmatically. Implement reverse-mode automatic differentiation with gradient accumulation, understand why 1/sqrt(d_k) prevents softmax saturation, and configure AdamW weight decay + cosine warmup schedules.',
    category: 'AI & Machine Learning',
    level: 'Advanced',
    rating: 4.9,
    enrolledCount: 7850,
    durationMinutes: 245,
    updatedAt: '2026-10-05',
    coverGradient: 'from-violet-950 via-slate-900 to-indigo-900',
    coverAccent: '#7C3AED',
    coverMotif: 'neural-lattice',
    instructor: {
      name: 'Dr. Priya Nair',
      role: 'Research Scientist',
      company: 'Foundry AI Lab',
      bio: 'Priya researches training dynamics and sparse attention architectures, translating transformer math into crystal-clear engineering implementations.',
      initials: 'PN',
      coursesCount: 2,
      studentsCount: 18700,
    },
    modules: [
      {
        id: 'mod-nn-autograd',
        title: 'Module 1: Computational Graphs & Attention Math',
        description: 'Reverse-mode autograd invariants and variance scaling in self-attention.',
        lessons: [
          {
            id: 'lesson-reverse-autograd',
            title: 'Reverse-Mode Autograd & Chain Rule Graphs',
            durationSec: 230,
            videoUrl: VIDEOS.BACKPROP_INT,
            summary:
              'Build a topological backward pass and avoid the classic branching-gradient overwrite bug.',
            objectives: [
              'Trace topological ordering in reverse-mode automatic differentiation.',
              'Explain why branching nodes must accumulate gradients with `+=` instead of `=`.',
            ],
            conceptNotes: [
              {
                heading: 'The Branching Gradient Accumulation Bug',
                body: 'If variable `x` is used twice—for instance `y = x * x` or in a residual skip connection `out = x + F(x)`—backprop visits `x` along two edges. Using `=` instead of `+=` silently drops one branch’s gradient!',
                codeSnippet: `// Inside backward() closure for z = a + b:
a.grad += 1.0 * out.grad; // MUST accumulate (+=), never assign (=)
b.grad += 1.0 * out.grad;`,
              },
            ],
            keyTakeaways: [
              'Always zero gradients (`zero_grad()`) before each training step since backward() uses `+=`.',
              'Traverse the computational graph in reverse topological order starting from scalar loss.',
              'Residual connections (`x + F(x)`) give gradients an unimpeded additive path (`1 + dF/dx`).',
              'Reverse-mode computes gradients for millions of weights in a single backward pass.',
            ],
            transcript: makeLongTranscript([
              'Forward-mode differentiation scales with the number of input parameters, making it useless for million-parameter networks.',
              'Reverse-mode autograd computes gradients for every parameter in one backward pass from scalar loss.',
              'During the forward pass, each tensor operation records a directed acyclic computational graph.',
              'To run backward, first topologically sort the graph so every consumer runs before its parents.',
              'Seed loss.grad equal to 1.0, then invoke local chain-rule closures in reverse topological order.',
              'Here is the number-one autograd bug: assigning parent.grad equals instead of plus-equals.',
              'Whenever a tensor feeds two branches—such as a residual skip connection—gradients must sum across all paths.',
              'That is also why optimizers require zero_grad before each step: gradients accumulate intentionally via plus-equals.',
              'Notice how residual skip connections keep derivative terms near 1 plus dF/dx, preventing vanishing gradients in deep layers.',
              'Next, we examine why scaled dot-product attention divides by the square root of key dimension d_k.',
            ]),
          },
          {
            id: 'lesson-transformers-attention',
            title: 'Scaled Dot-Product Attention & Causal Masking',
            durationSec: 15,
            videoUrl: VIDEOS.ATTENTION,
            summary:
              'Prevent softmax gradient vanishing using 1/sqrt(d_k) scaling and enforce autoregressive causality with -inf masks.',
            objectives: [
              'Derive why `Var(q · k) = d_k` for unit-variance Q and K vectors.',
              'Explain why causal masking sets future positions to `-Infinity` BEFORE softmax, not `0` after.',
            ],
            conceptNotes: [
              {
                heading: 'Pre-Softmax Masking Rule',
                body: 'Setting future attention weights to `0` AFTER softmax leaves row probabilities summing to less than 1.0. Setting logits to `-Infinity` BEFORE softmax makes `exp(-Infinity) = 0`, keeping row weights cleanly normalized to 1.0.',
                codeSnippet: `const scale = Math.sqrt(headDim);
const scores = qkDot / scale;
const masked = isFutureToken ? -Infinity : scores; // apply BEFORE softmax`,
              },
            ],
            keyTakeaways: [
              'Dividing `QK^T` by `sqrt(d_k)` restores unit variance before softmax.',
              'Prevent softmax gradient collapse by scaling logits down as head dimension grows.',
              'Apply causal `-Infinity` masks BEFORE softmax so remaining past weights sum to 1.',
              'Multi-head attention splits `d_model` across `h` heads to attend to diverse subspaces.',
            ],
            transcript: makeShortTranscript([
              'Self-attention computes pairwise token affinities via Query-Key dot products: Q times K transpose.',
              'If Q and K elements have zero mean and unit variance, their dot product has variance equal to dimension d_k.',
              'For d_k equals 64, large positive or negative logits push softmax into extreme saturation near 1 or 0.',
              'In saturated softmax regions, gradients collapse toward zero and training stalls.',
              'Dividing logits by square root of d_k restores unit variance regardless of head size.',
              'For autoregressive decoders, set upper-triangular future logits to negative infinity before softmax.',
              'Exponentiating negative infinity yields zero while keeping past attention weights summing cleanly to one.',
              'Next, we examine AdamW optimization, warmup schedules, and gradient norm clipping.',
            ]),
          },
        ],
      },
      {
        id: 'mod-nn-optim',
        title: 'Module 2: Optimization & Training Stability',
        description: 'Decoupled weight decay (AdamW), linear LR warmup, and gradient clipping.',
        lessons: [
          {
            id: 'lesson-adamw',
            title: 'AdamW, Weight Decay & Cosine Warmup',
            durationSec: 190,
            videoUrl: VIDEOS.BACKPROP_CALC,
            summary:
              'Understand why classic Adam + L2 penalty fails and how AdamW decouples weight decay cleanly.',
            objectives: [
              'Distinguish L2 regularization inside Adam from decoupled weight decay in AdamW.',
              'Configure linear warmup + cosine decay + global gradient norm clipping.',
            ],
            conceptNotes: [
              {
                heading: 'Why L2 + Adam Fails',
                body: 'In standard Adam, adding `λ * w` to the gradient means the decay term gets divided by the adaptive second-moment `sqrt(v_t)`. Weights with large historical gradients receive almost NO regularization! AdamW applies `w = w - lr * λ * w` directly outside the adaptive step.',
                codeSnippet: `// Decoupled AdamW parameter update
w -= lr * weightDecay * w; // decoupled decay outside adaptive denominator
w -= lr * mHat / (Math.sqrt(vHat) + eps);`,
              },
            ],
            keyTakeaways: [
              'Always prefer AdamW over Adam + L2 penalty for transformer and vision models.',
              'Warm up LR linearly for the first 2–5% of steps while `v_t` estimates stabilize.',
              'Decay learning rate smoothly via a cosine schedule after warmup completes.',
              'Clip global gradient norm (e.g., max_norm = 1.0) to survive noisy outlier batches.',
            ],
            transcript: makeLongTranscript([
              'Training deep transformers with naive SGD often diverges or stalls in ill-conditioned curvature.',
              'Adam tracks exponential moving averages of both first-moment gradients m_t and squared variance v_t.',
              'However, classic Adam with L2 regularization adds lambda times w directly into the gradient.',
              'Because Adam divides updates by square root of v_t, parameters with large gradients get unfairly weak weight decay.',
              'AdamW fixes this by decoupling weight decay—shrinking weights proportionally outside the adaptive denominator.',
              'Early in training, v_t bias-correction estimates are still noisy on tiny batch counts.',
              'A linear learning-rate warmup over the first few thousand steps prevents huge destructive early jumps.',
              'After warmup, a cosine decay schedule lowers the learning rate smoothly down to ten percent of peak.',
              'Always pair this with global L2 gradient norm clipping at 1.0 to catch outlier batch spikes.',
              'Test your neural network optimization knowledge in the module quiz.',
            ]),
          },
          {
            id: 'lesson-mixed-precision-eval',
            title: 'Mixed Precision (BF16), Gradient Checkpointing & Loss Curves',
            durationSec: 15,
            videoUrl: VIDEOS.TRANSFORMERS,
            summary:
              'Cut transformer VRAM usage cleanly using BF16 autocast, activation checkpointing, and loss-spike diagnostics.',
            objectives: [
              'Contrast FP16 dynamic range overflow (requiring GradScaler) against BF16’s 8-bit exponent.',
              'Trade ~30% extra compute for massive activation memory savings via gradient checkpointing.',
            ],
            conceptNotes: [
              {
                heading: 'Why BF16 Eliminates GradScaler Complexity',
                body: 'FP16 uses only 5 exponent bits (max ~65,504), causing frequent gradient overflow/underflow without dynamic loss scaling. Brain Float 16 (BF16) keeps FP32’s full 8-bit exponent range while trimming mantissa precision—matching FP32 stability while halving activation bandwidth.',
                codeSnippet: `with torch.autocast(device_type="cuda", dtype=torch.bfloat16):
    logits = model(input_ids)
    loss = F.cross_entropy(logits.view(-1, vocab), targets.view(-1))`,
              },
            ],
            keyTakeaways: [
              'Keep master weights and optimizer moments (`m_t`, `v_t`) in FP32 while running forward matmuls in BF16.',
              'Prefer BF16 over FP16 on Ampere+ GPUs to eliminate dynamic GradScaler tuning.',
              'Use activation checkpointing on transformer blocks when batch/sequence length hits VRAM limits.',
              'Monitor gradient norms alongside training loss to spot instability before NaN divergence.',
            ],
            transcript: makeShortTranscript([
              'Memory bandwidth and GPU VRAM, not raw FLOPs, limit most transformer training runs.',
              'Mixed precision runs matrix multiplications in 16-bit formats while keeping master optimizer weights in FP32.',
              'Standard FP16 has a narrow 5-bit exponent that overflows easily, requiring careful loss scaling.',
              'Brain Float 16 preserves FP32’s full 8-bit exponent range, eliminating overflow headaches on modern accelerators.',
              'When long context windows still exhaust VRAM, enable activation checkpointing on transformer layers.',
              'Checkpointing discards intermediate activations during forward pass and recomputes them during backward pass.',
              'Plot global gradient norms alongside loss curves to catch spiky outlier batches before divergence.',
              'Test your understanding in the Neural Networks & Transformers Quiz.',
            ]),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-neural-nets',
        title: 'Neural Networks & Transformers Quiz',
        description: 'Assess your grasp of autograd graphs, attention variance scaling, causal masking, and AdamW.',
        timeLimitSec: 210,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-nn-1',
            type: 'multiple-choice',
            prompt:
              'In an autoregressive decoder, why is the causal mask applied by setting future positions to `-Infinity` BEFORE `softmax` rather than setting them to `0` AFTER `softmax`?',
            options: [
              { id: 'a', text: 'Zeroing after softmax leaves past attention weights summing to less than 1.0; `-Infinity` pre-softmax makes `exp(-Inf) = 0` and re-normalizes valid weights to 1.0' },
              { id: 'b', text: 'GPUs cannot multiply floating-point matrices by 0' },
              { id: 'c', text: 'Softmax turns negative infinity into 1.0' },
              { id: 'd', text: 'Pre-softmax masking eliminates the Value projection matrix' },
            ],
            correctOptionId: 'a',
            explanation:
              'Setting logits to `-Infinity` before softmax yields `exp(-Inf) = 0` inside the softmax denominator, guaranteeing valid causal attention weights still sum to exactly 1.0.',
          },
          {
            id: 'q-nn-2',
            type: 'multi-select',
            prompt:
              'Which bugs occur if an autograd engine uses `parent.grad = localGrad * out.grad` instead of `+=`? (Select all that apply)',
            options: [
              { id: 'a', text: 'Residual connections `x + F(x)` overwrite one branch’s gradient with the other’s' },
              { id: 'b', text: 'Expressions reusing a variable like `y = x * x` compute only half the true derivative (`x` instead of `2x`)' },
              { id: 'c', text: 'Shared embedding weights across tokens lose gradients from earlier positions' },
              { id: 'd', text: 'Forward pass activation values change during inference' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'By the multivariable chain rule, whenever a node fans out to multiple consumers, incoming gradients sum (`+=`). Overwriting (`=`) corrupts skip connections, self-products, and shared weights, while forward inference does not run backward.',
          },
          {
            id: 'q-nn-3',
            type: 'drag-to-order',
            prompt: 'Order the steps of a single PyTorch/autograd training step:',
            items: [
              { id: 'nn-3', text: 'Call `loss.backward()` in reverse topological order to accumulate gradients' },
              { id: 'nn-1', text: 'Clear previous gradients (`optimizer.zero_grad()`) and run forward pass' },
              { id: 'nn-4', text: 'Clip global gradient norm and call `optimizer.step()` (AdamW)' },
              { id: 'nn-2', text: 'Compute scalar loss against target labels' },
            ],
            correctOrder: ['nn-1', 'nn-2', 'nn-3', 'nn-4'],
            explanation:
              'Clear stale gradients first, run forward, compute scalar loss, backpropagate, then clip norms and step the optimizer.',
          },
          {
            id: 'q-nn-4',
            type: 'multiple-choice',
            prompt:
              'What flaw in classic Adam + L2 regularization does AdamW fix?',
            options: [
              { id: 'a', text: 'Classic Adam scales the L2 penalty by `1 / sqrt(v_t)`, weakening regularization on weights with large historical gradients' },
              { id: 'b', text: 'Classic Adam cannot run with cosine learning rate schedules' },
              { id: 'c', text: 'Classic Adam requires zero-initialized weights' },
              { id: 'd', text: 'AdamW removes the need for a learning rate hyperparameter' },
            ],
            correctOptionId: 'a',
            explanation:
              'In Adam, L2 added to the gradient gets divided by `sqrt(v_t)`, so frequently updated weights decay less. AdamW applies weight decay directly (`w -= lr * λ * w`), decoupling it cleanly.',
          },
          {
            id: 'q-nn-5',
            type: 'multiple-choice',
            prompt:
              'If Query and Key vectors of dimension `d_k = 100` have independent unit-variance components, what is the standard deviation of `q · k` BEFORE scaling?',
            options: [
              { id: 'a', text: '1' },
              { id: 'b', text: '10' },
              { id: 'c', text: '100' },
              { id: 'd', text: '0.1' },
            ],
            correctOptionId: 'b',
            explanation:
              'Sum of 100 independent unit-variance products has variance 100, hence standard deviation `sqrt(100) = 10`. Dividing by `sqrt(d_k) = 10` restores standard deviation 1.',
          },
        ],
      },
    ],
  },
  {
    id: 'trees-tries-heaps-fundamentals',
    title: 'Trees, Tries & Heaps: Core Foundations',
    subtitle: 'O(L) prefix Tries for autocomplete, balanced BSTs, flat-array binary heaps, and Top-K streaming.',
    description:
      'Build mastery over hierarchical data structures used in search engines, schedulers, and streaming analytics. Implement a prefix Trie for instant autocomplete, preserve O(log N) height invariants in balanced trees, derive binary heap index math, and solve streaming Top-K queries in O(N log K).',
    category: 'Data Structures',
    level: 'Beginner',
    rating: 4.7,
    enrolledCount: 14120,
    durationMinutes: 165,
    updatedAt: '2026-07-30',
    coverGradient: 'from-teal-950 via-slate-900 to-cyan-950',
    coverAccent: '#0D9488',
    coverMotif: 'graph-nodes',
    instructor: {
      name: 'Prof. Nadia Al-Mansoor',
      role: 'Computer Science Educator',
      company: 'Kestrel Research',
      bio: 'Nadia has taught algorithms and data structures to over 60,000 engineers through interactive trace visualizers and production systems case studies.',
      initials: 'NA',
      coursesCount: 6,
      studentsCount: 62300,
    },
    modules: [
      {
        id: 'mod-tries-trees',
        title: 'Module 1: Prefix Tries & Balanced Search Trees',
        description: 'O(L) string prefix lookup, radix compression, and balanced BST traversal invariants.',
        lessons: [
          {
            id: 'lesson-prefix-tries',
            title: 'Designing Autocomplete with Prefix Tries',
            durationSec: 170,
            videoUrl: VIDEOS.BST_INTRO,
            summary:
              'Achieve O(L) prefix matching independent of dictionary size and rank top completions cleanly.',
            objectives: [
              'Contrast O(L) Trie prefix lookup against O(N * L) linear scanning and O(L log N) binary search.',
              'Handle word deletions safely without breaking sibling words sharing prefixes.',
            ],
            conceptNotes: [
              {
                heading: 'The `isEndOfWord` & Deletion Edge Case',
                body: 'If `"app"` and `"apple"` are both inserted, `"app"` sets `isEndOfWord = true` on the second `p` node. Deleting `"apple"` must NOT delete the `p` nodes because `"app"` still ends there—only prune childless nodes bottom-up while `isEndOfWord === false`.',
                codeSnippet: `class TrieNode {
  children = new Map<string, TrieNode>();
  isEndOfWord = false;
}`,
              },
            ],
            keyTakeaways: [
              'Trie lookup depends strictly on query length `L`, not total dictionary count `N`.',
              'Use `isEndOfWord` flags so prefixes of longer words remain valid matches.',
              'Prune nodes bottom-up on delete only while they have zero children and `isEndOfWord === false`.',
              'Compress single-child chains into Radix/Patricia tries when memory footprint matters.',
            ],
            transcript: makeLongTranscript([
              'Scanning an array of 500,000 course titles on every keystroke scales linearly with dictionary size.',
              'A Prefix Trie stores characters along shared root-to-leaf paths so common prefixes are stored once.',
              'Finding the subtree for a five-letter query takes just five map lookups—O of L—regardless of total words.',
              'Every node tracks a map of child characters plus an isEndOfWord boolean flag.',
              'That flag distinguishes valid standalone words like app from mere intermediate prefixes of apple.',
              'When deleting apple, only prune nodes backward while they have zero remaining children and are not word endings.',
              'To render fast top-5 autocomplete suggestions, cache top popular IDs directly on intermediate prefix nodes.',
              'When dictionaries have long unbranched suffixes, Radix tries collapse single-child chains into whole substrings.',
              'Always normalize case or diacritics consistently during both insertion and query traversal.',
              'Next, we examine Binary Search Tree traversals and balanced height invariants.',
            ]),
          },
          {
            id: 'lesson-bst-traversals',
            title: 'Binary Search Trees, In-Order Traversal & Balancing',
            durationSec: 15,
            videoUrl: VIDEOS.BST_INSERT,
            summary:
              'Verify BST validity across ancestor bounds and maintain O(log N) height against sorted insertion skew.',
            objectives: [
              'Avoid the classic BST validation bug of checking only immediate left/right children.',
              'Explain why inserting sorted keys into an unbalanced BST degrades search to O(N).',
            ],
            conceptNotes: [
              {
                heading: 'The Local-Check BST Validation Bug',
                body: 'Checking only `left.val < node.val < right.val` misses invalid subtrees like `root=10, right=15, right.left=6` (6 < 15 locally, yet 6 violates root 10!). Always pass `(minBound, maxBound)` ranges down the recursion.',
                codeSnippet: `function isValidBST(node: TreeNode | null, min = -Infinity, max = Infinity): boolean {
  if (!node) return true;
  if (node.val <= min || node.val >= max) return false;
  return isValidBST(node.left, min, node.val) && isValidBST(node.right, node.val, max);
}`,
              },
            ],
            keyTakeaways: [
              'In-order traversal (`left -> node -> right`) visits BST keys in strictly sorted ascending order.',
              'Validate BSTs with propagated `(min, max)` ancestor bounds, not just direct child checks.',
              'Inserting pre-sorted keys into an unbalanced BST degenerates tree height to O(N).',
              'Self-balancing trees (AVL, Red-Black) use O(1) rotations to guarantee O(log N) height.',
            ],
            transcript: makeShortTranscript([
              'A Binary Search Tree maintains every left descendant smaller and every right descendant larger than the node.',
              'Running an in-order traversal visits keys in sorted ascending sequence in O of N time.',
              'A classic interview bug validates BSTs by comparing only each node to its immediate children.',
              'That local check fails when a deep node in the right subtree is smaller than the root ancestor.',
              'Always pass strict lower and upper bounds down recursive BST validation calls.',
              'Also remember that inserting pre-sorted timestamps into a plain BST creates a tall O of N linked list.',
              'Self-balancing AVL and Red-Black trees restore O of log N height with single and double rotations.',
              'In Module 2, we build array-backed Binary Heaps and Priority Schedulers.',
            ]),
          },
        ],
      },
      {
        id: 'mod-heaps-priority',
        title: 'Module 2: Binary Heaps & Priority Queues',
        description: 'Flat-array binary heaps, O(n) bottom-up heapify, and Top-K streaming patterns.',
        lessons: [
          {
            id: 'lesson-binary-heaps',
            title: 'Array-Backed Binary Heaps & Top-K Streams',
            durationSec: 185,
            videoUrl: VIDEOS.PQ_INTRO,
            summary:
              'Represent complete binary trees in flat arrays, prove O(n) heapify, and track Top-K items in O(K) space.',
            objectives: [
              'Compute parent `(i - 1) >> 1` and children `2i + 1`, `2i + 2` in 0-indexed arrays.',
              'Explain why a Min-Heap of size K finds the Top K LARGEST elements in a stream.',
            ],
            conceptNotes: [
              {
                heading: 'Why Min-Heap for Top-K Largest?',
                body: 'Intuition often picks a Max-Heap for Top-K largest—which fails because you cannot evict the *K-th smallest* element in O(log K) without scanning! A Min-Heap of size K keeps the smallest of the top K at index 0, letting you compare and evict it in O(log K) whenever a larger item arrives.',
                codeSnippet: `function pushTopK(minHeap: MinHeap, score: number, k: number) {
  minHeap.push(score);
  if (minHeap.size() > k) minHeap.pop(); // evict weakest of top-K in O(log K)
}`,
              },
            ],
            keyTakeaways: [
              '0-indexed heap children sit at `2i + 1` and `2i + 2`; parent sits at `Math.floor((i - 1) / 2)`.',
              'Bottom-up Floyd’s `heapify` sifts down from `n/2 - 1` to `0` in linear O(n) time.',
              'Contiguous flat arrays avoid pointer chasing and improve CPU cache locality.',
              'Use a Min-Heap of capacity K to find the Top K Largest elements from an unbounded stream.',
            ],
            transcript: makeLongTranscript([
              'A binary heap packs a complete binary tree into a contiguous flat array with zero pointer overhead.',
              'In 0-indexed arrays, node i has left child at 2i plus 1 and right child at 2i plus 2.',
              'Its parent sits cleanly at floor of i minus 1 divided by 2.',
              'Popping the minimum saves index 0, moves the tail element to the root, and sifts down to restore heap order.',
              'Building a heap bottom-up via Floyd’s heapify starts at the last non-leaf node and sifts downward.',
              'Because half of all nodes are leaves needing zero work, bottom-up heapify runs in linear O of n time.',
              'To maintain the Top 10 highest-rated items in an unbounded stream, keep a Min-Heap capped at size 10.',
              'The root always exposes the weakest member of the top 10 for O of log K comparison and eviction.',
              'Cache-friendly contiguous storage makes binary heaps faster in practice than pointer-based trees.',
              'Next, we apply priority heaps to job schedulers and dual-heap streaming medians.',
            ]),
          },
          {
            id: 'lesson-priority-schedulers',
            title: 'Two-Heap Streaming Medians & Task Schedulers',
            durationSec: 15,
            videoUrl: VIDEOS.MIN_MAX_HEAP,
            summary:
              'Compute running medians in O(log N) per insert using balanced Max/Min heaps and design deterministic task queues.',
            objectives: [
              'Balance a lower Max-Heap and upper Min-Heap so their sizes differ by at most 1.',
              'Break priority ties deterministically in task schedulers using sequence counters.',
            ],
            conceptNotes: [
              {
                heading: 'Dual-Heap Median Invariant',
                body: 'Keep the smaller half of numbers in a Max-Heap (`low`) and the larger half in a Min-Heap (`high`), maintaining `low.size() >= high.size()` and `low.size() - high.size() <= 1`. If total count is odd, median is `low.peek()`; if even, `(low.peek() + high.peek()) / 2`.',
                codeSnippet: `function getMedian(lowMax: MaxHeap, highMin: MinHeap): number {
  if (lowMax.size() > highMin.size()) return lowMax.peek();
  return (lowMax.peek() + highMin.peek()) / 2;
}`,
              },
            ],
            keyTakeaways: [
              'Two balanced heaps compute exact streaming medians in O(log N) insert and O(1) read.',
              'Keep every element in the lower Max-Heap <= every element in the upper Min-Heap.',
              'Always include a monotonic sequence number as a secondary tie-breaker for FIFO fairness on equal priorities.',
              'Re-balance after each insertion whenever `low.size() > high.size() + 1` or `high.size() > low.size()`.',
            ],
            transcript: makeShortTranscript([
              'Computing the median of a live latency stream by re-sorting on every request costs O of N log N per sample.',
              'Pairing a Max-Heap for the lower half with a Min-Heap for the upper half solves streaming medians cleanly.',
              'Keep every element in the lower Max-Heap smaller than or equal to the upper Min-Heap root.',
              'Maintain size balance so both heaps differ in count by at most one element.',
              'Reading the median then runs in constant O of 1 time by peeking one or both heap tops.',
              'In production task schedulers backed by heaps, equal priorities do not preserve insertion order by default.',
              'Attach a monotonic integer sequence ID to break equal-priority ties in deterministic FIFO order.',
              'Complete the Trees, Tries & Heaps Assessment to verify your mastery.',
            ]),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-trees-heaps',
        title: 'Trees, Tries & Heaps Assessment',
        description: 'Verify your skills in Prefix Trie semantics, BST bounds, heap index math, and Top-K streaming.',
        timeLimitSec: 180,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-th-1',
            type: 'multiple-choice',
            prompt:
              'You are streaming 10,000,000 click counts and must report the Top 50 MOST-clicked items using minimal memory. Which structure is optimal?',
            options: [
              { id: 'a', text: 'A Max-Heap capped at capacity 50' },
              { id: 'b', text: 'A Min-Heap capped at capacity 50' },
              { id: 'c', text: 'A Prefix Trie of all 10,000,000 integers' },
              { id: 'd', text: 'Sorting the full 10,000,000 array on every event' },
            ],
            correctOptionId: 'b',
            explanation:
              'A Min-Heap of size 50 keeps the 50 largest counts while exposing the smallest of those 50 at root—allowing O(log 50) comparison and eviction; a Max-Heap only exposes the overall max.',
          },
          {
            id: 'q-th-2',
            type: 'multi-select',
            prompt:
              'Which statements accurately describe Prefix Tries? (Select all that apply)',
            options: [
              { id: 'a', text: 'Checking whether a prefix of length L exists takes O(L) time, independent of dictionary word count N' },
              { id: 'b', text: 'Shared prefixes reuse common ancestor nodes' },
              { id: 'c', text: 'Deleting "apple" when "app" is also stored must keep the shared `a → p → p` nodes intact' },
              { id: 'd', text: 'Tries always use less RAM than a sorted string array regardless of alphabet size' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Tries give O(L) lookup, share prefix paths, and preserve sub-words via `isEndOfWord`; however, uncompressed tries with large character maps can consume more RAM than compact arrays.',
          },
          {
            id: 'q-th-3',
            type: 'drag-to-order',
            prompt: 'Order the steps to pop and return the minimum element from an array-backed Min-Heap:',
            items: [
              { id: 'hp-3', text: 'Sift the new root down by swapping with its smaller child until heap order holds' },
              { id: 'hp-1', text: 'Read and save the minimum element at index 0' },
              { id: 'hp-2', text: 'Move the last array element into index 0 and pop the array tail' },
            ],
            correctOrder: ['hp-1', 'hp-2', 'hp-3'],
            explanation:
              'Saving index 0, replacing it with the tail preserves completeness in O(1), and sifting down restores the min-heap invariant in O(log n).',
          },
          {
            id: 'q-th-4',
            type: 'multiple-choice',
            prompt:
              'In a 0-indexed binary heap array of length 12, what are the indices of the parent and children of node `i = 3`?',
            options: [
              { id: 'a', text: 'Parent: 1, Children: 7 and 8' },
              { id: 'b', text: 'Parent: 2, Children: 6 and 7' },
              { id: 'c', text: 'Parent: 1, Children: 6 and 7' },
              { id: 'd', text: 'Parent: 0, Children: 4 and 5' },
            ],
            correctOptionId: 'a',
            explanation:
              'Parent of 3 is `floor((3 - 1) / 2) = 1`; left child is `2*3 + 1 = 7`; right child is `2*3 + 2 = 8`.',
          },
          {
            id: 'q-th-5',
            type: 'multiple-choice',
            prompt:
              'Why does checking `node.left.val < node.val < node.right.val` at every node fail to guarantee a valid Binary Search Tree?',
            options: [
              { id: 'a', text: 'A deep node in the right subtree can still violate an upper ancestor’s lower bound (e.g., `root=10, right=15, right.left=6`)' },
              { id: 'b', text: 'BSTs forbid even integer keys' },
              { id: 'c', text: 'In-order traversal visits root before left child' },
              { id: 'd', text: 'Children cannot be compared in O(1) time' },
            ],
            correctOptionId: 'a',
            explanation:
              'Every node in a right subtree must exceed ALL ancestors above it where it branched right; recursive validation must propagate `(minBound, maxBound)` intervals.',
          },
        ],
      },
    ],
  },
];

export const COURSES: Course[] = RAW_COURSES.map(normalizeCourse);

export const CURRICULUM_STATS = {
  totalCourses: COURSES.length,
  totalModules: COURSES.reduce((sum, c) => sum + c.modules.length, 0),
  totalLessons: COURSES.reduce(
    (sum, c) => sum + c.modules.reduce((mSum, m) => mSum + m.lessons.length, 0),
    0
  ),
  totalTranscriptLines: COURSES.reduce(
    (sum, c) =>
      sum +
      c.modules.reduce(
        (mSum, m) => mSum + m.lessons.reduce((lSum, l) => lSum + l.transcript.length, 0),
        0
      ),
    0
  ),
  totalQuizzes: COURSES.reduce((sum, c) => sum + c.quizzes.length, 0),
  totalQuizQuestions: COURSES.reduce(
    (sum, c) => sum + c.quizzes.reduce((qSum, q) => qSum + q.questions.length, 0),
    0
  ),
};

export function getCourseById(courseId: string | undefined): Course | undefined {
  if (!courseId) return undefined;
  return COURSES.find((c) => c.id === courseId);
}

export function getAllLessonsForCourse(course: Course) {
  return course.modules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      ...lesson,
      moduleId: mod.id,
      moduleTitle: mod.title,
    }))
  );
}
