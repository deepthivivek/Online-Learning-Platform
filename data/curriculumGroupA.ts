import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from './videoCatalog';

export const CURRICULUM_GROUP_A: Course[] = [
  // 1. FULL STACK WEB DEVELOPER
  {
    id: 'full-stack-developer',
    title: 'Full Stack Web Developer',
    subtitle:
      'Complete end-to-end roadmap from HTML5, CSS Grid, JavaScript & TypeScript to React, Next.js, Node/Express, PostgreSQL & Docker.',
    description:
      'Master every layer required to build and ship complete web products independently. This four-module career roadmap starts with semantic HTML5 and responsive CSS layouts, builds deep fluency in JavaScript and TypeScript, moves into React and Next.js full-stack apps, and concludes with Express REST APIs, PostgreSQL schemas, and Docker container deployment.',
    category: 'Web Development',
    level: 'Intermediate',
    rating: 4.9,
    enrolledCount: 48920,
    durationMinutes: 1860,
    updatedAt: '2026-10-20',
    coverGradient: 'from-sky-900 via-slate-900 to-cyan-900',
    coverAccent: '#38BDF8',
    coverMotif: 'grid-architecture',
    instructor: {
      name: 'Elena Vance',
      role: 'Principal Full Stack Architect',
      company: 'Vercel Alumni Labs',
      bio: 'Led full-stack platform teams building high-throughput Next.js applications, PostgreSQL data layers, and production APIs.',
      initials: 'EV',
      coursesCount: 4,
      studentsCount: 68400,
    },
    modules: [
      {
        id: 'fs-mod-1',
        title: 'Module 1: Web Foundations — HTML5 & Modern CSS',
        description:
          'Build accessible semantic document trees, responsive forms, Flexbox/Grid layouts, and adaptive spacing systems.',
        lessons: [
          {
            id: 'fs-html-semantics',
            title: 'Semantic HTML5, Forms & Document Architecture',
            durationSec: 14400,
            videoUrl: VIDEOS.HTML_FULL,
            summary:
              'Complete HTML5 course covering semantic landmarks, accessible forms, native validation, tables, media elements, and document metadata.',
            objectives: [
              'Replace generic <div> soup with <header>, <nav>, <main>, <article>, and <footer> landmarks.',
              'Build accessible forms using explicit <label for>, fieldsets, and native constraint attributes.',
              'Structure responsive metadata, OpenGraph tags, and semantic tables cleanly.',
            ],
            keyTakeaways: [
              'Semantic landmarks enable screen-reader skip navigation and improve SEO document clarity.',
              'Every form control must pair with a programmatic <label> or aria-label.',
              'Use <button type="button|submit"> for actions and <a href> strictly for navigation.',
              'Validate form inputs on both client attributes and server request schemas.',
            ],
            conceptNotes: [
              {
                heading: 'Accessible Landmark & Form Pattern',
                body: 'Structure pages with one <main> landmark and connect labels directly to inputs so assistive technologies announce every control accurately.',
                codeSnippet: `<main id="checkout">
  <form action="/api/orders" method="post">
    <label for="customer-email">Work Email</label>
    <input id="customer-email" name="email" type="email" required autocomplete="email" />
    <button type="submit">Place Order</button>
  </form>
</main>`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand why semantic HTML landmarks matter for browsers, search engines, and assistive tools.',
                'Set up the HTML5 doctype, viewport meta tags, and character encoding correctly.',
                'Use headings h1 through h6 in strict hierarchical order without skipping levels.',
                'Author lists, links, figures, and responsive images with descriptive alt attributes.',
                'Structure tabular financial and metric data using thead, tbody, and th scope attributes.',
                'Build interactive forms with input types, select menus, fieldsets, and client-side constraints.',
                'Organize page regions with header, nav, main, aside, and footer elements.',
                'Audit a complete multi-section web page for valid HTML semantics and keyboard reachability.',
              ],
              14400
            ),
          },
          {
            id: 'fs-css-responsive',
            title: 'CSS Layout Engine — Box Model, Flexbox & Grid',
            durationSec: 19800,
            videoUrl: VIDEOS.CSS_FULL,
            summary:
              'Comprehensive CSS bootcamp spanning specificity, box-sizing, Flexbox alignment, CSS Grid page layouts, custom properties, and responsive media queries.',
            objectives: [
              'Predict cascade specificity and inherit CSS custom properties cleanly across components.',
              'Combine Flexbox for 1D toolbars with CSS Grid for 2D responsive card and dashboard layouts.',
              'Use fluid units (rem, %, minmax, clamp) without fixed-width horizontal overflow.',
            ],
            keyTakeaways: [
              'Always set `box-sizing: border-box` globally so padding never breaks grid widths.',
              'Flexbox excels along a single axis while CSS Grid controls rows and columns simultaneously.',
              '`repeat(auto-fit, minmax(min(100%, 280px), 1fr))` creates responsive grids without brittle breakpoints.',
              'Animate only `transform` and `opacity` to avoid triggering browser layout reflows.',
            ],
            conceptNotes: [
              {
                heading: 'Responsive Fluid Grid Pattern',
                body: 'Use `minmax(min(100%, 280px), 1fr)` so cards wrap smoothly across mobile, tablet, and widescreen viewports without horizontal scrollbars.',
                codeSnippet: `.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: clamp(1rem, 2vw, 1.5rem);
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore how the CSS cascade, inheritance, and selector specificity resolve competing rules.',
                'Master the box model: content, padding, border, margin collapsing, and border-box sizing.',
                'Use rem, em, vh, vw, and CSS custom properties for maintainable spacing and color tokens.',
                'Align navigation bars and button groups cleanly using Flexbox main and cross axes.',
                'Design multi-column page layouts with CSS Grid tracks, gap spacing, and grid-template-areas.',
                'Make interfaces adapt from 320px mobile screens to wide desktops using mobile-first queries.',
                'Style crisp hover, focus-visible, and disabled interactive states for accessibility.',
                'Compose dark/light theme tokens and GPU-friendly transitions without layout thrashing.',
              ],
              19800
            ),
          },
        ],
      },
      {
        id: 'fs-mod-2',
        title: 'Module 2: JavaScript & TypeScript Core',
        description:
          'Master modern ES6+ JavaScript, DOM events, async/await fetch flows, and end-to-end TypeScript static contracts.',
        lessons: [
          {
            id: 'fs-javascript-core',
            title: 'JavaScript Programming, DOM & Async Runtime',
            durationSec: 16200,
            videoUrl: VIDEOS.JS_FULL,
            summary:
              'Full JavaScript engineering course covering closures, array pipelines, DOM event delegation, Promises, async/await, and REST fetch error handling.',
            objectives: [
              'Write pure, predictable transformations using map, filter, reduce, and destructuring.',
              'Handle user interactions efficiently with DOM queries and event delegation.',
              'Build resilient async network calls with try/catch, AbortController, and response validation.',
            ],
            keyTakeaways: [
              'Check `response.ok` explicitly with `fetch()`, because HTTP 404/500 does not reject the Promise.',
              'Use closures and block-scoped `const`/`let` to eliminate accidental shared global mutation.',
              'Event delegation attaches one listener to a parent container rather than hundreds of child nodes.',
              'Cancel stale async searches using `AbortController` to avoid out-of-order UI updates.',
            ],
            conceptNotes: [
              {
                heading: 'Cancellation-Safe Async Fetch',
                body: 'Always guard fetch requests against non-2xx responses and abort stale requests when filters change quickly.',
                codeSnippet: `async function fetchCourses(query: string, signal: AbortSignal) {
  const res = await fetch(\`/api/courses?q=\${encodeURIComponent(query)}\`, { signal });
  if (!res.ok) throw new Error(\`Request failed: \${res.status}\`);
  return res.json();
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Initialize variables with const and let and trace lexical scope across functions and blocks.',
                'Transform collections cleanly using arrow functions, map, filter, reduce, and Object entries.',
                'Understand closures, execution context, and how callbacks retain outer lexical environments.',
                'Query and mutate DOM elements safely without triggering XSS via innerHTML.',
                'Handle browser events cleanly using event bubbling and parent-level event delegation.',
                'Trace Promise states—pending, fulfilled, rejected—and compose concurrent work with Promise.all.',
                'Write readable async/await data loaders with proper try/catch/finally cleanup.',
                'Persist client preferences safely in localStorage wrapped in defensive JSON parse guards.',
              ],
              16200
            ),
          },
          {
            id: 'fs-typescript-safety',
            title: 'TypeScript Full Course — Type Safety & Generics',
            durationSec: 18000,
            videoUrl: VIDEOS.TS_FULL,
            summary:
              'Complete TypeScript course covering strict compiler flags, interfaces vs type aliases, discriminated unions, generics, utility types, and runtime type narrowing.',
            objectives: [
              'Enable `strict` mode and eliminate unsafe `any` escape hatches across full-stack codebases.',
              'Model API responses and UI state machines with discriminated unions and exhaustive `never` checks.',
              'Author reusable generic hooks, repository helpers, and mapped utility types.',
            ],
            keyTakeaways: [
              'TypeScript erases types at compile time—always validate untrusted JSON boundaries at runtime.',
              'Discriminated unions (`status: "loading" | "error" | "ready"`) eliminate impossible UI states.',
              'Use `unknown` instead of `any` for external inputs and narrow safely via type predicates.',
              'Built-in `Pick`, `Omit`, `Partial`, and `Record` keep DTO definitions DRY and accurate.',
            ],
            conceptNotes: [
              {
                heading: 'Discriminated Union State Machine',
                body: 'Represent async view states as a tagged union so TypeScript narrows available fields automatically in each branch.',
                codeSnippet: `type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: T };

function renderCount(state: AsyncState<string[]>): string {
  if (state.status === 'loading') return 'Loading...';
  if (state.status === 'error') return state.message;
  return \`\${state.data.length} items\`;
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Configure tsconfig.json with strict null checks and noImplicitAny for strong guarantees.',
                'Define structural interfaces and type aliases for domain models and API payloads.',
                'Use union and intersection types to compose flexible function signatures cleanly.',
                'Narrow unknown values using typeof, instanceof, in checks, and custom type guards.',
                'Model state machines with discriminated unions and verify exhaustiveness using never.',
                'Write generic functions and React props with constrained type parameters.',
                'Derive form update types effortlessly using Pick, Omit, Partial, and ReturnType.',
                'Bridge compile-time types with runtime validation before writing to databases.',
              ],
              18000
            ),
          },
        ],
      },
      {
        id: 'fs-mod-3',
        title: 'Module 3: React & Next.js Frontend Architecture',
        description:
          'Build interactive React component trees with hooks, typed state, Next.js App Router server/client boundaries, and API routes.',
        lessons: [
          {
            id: 'fs-react-typescript',
            title: 'React with TypeScript — State, Hooks & Component Patterns',
            durationSec: 5400,
            videoUrl: VIDEOS.REACT_TS,
            summary:
              'Hands-on React + TypeScript course covering typed props, state updates, effects, context providers, memoized derived lists, and controlled forms.',
            objectives: [
              'Type component props, children slots, and DOM event handlers cleanly in TypeScript.',
              'Manage local UI state vs shared context without unnecessary re-renders or stale closures.',
              'Compute filtered and sorted catalog views in render with `useMemo` instead of duplicate effect state.',
            ],
            keyTakeaways: [
              'Derive filtered lists during render rather than synchronizing extra state inside `useEffect`.',
              'Use functional state updaters `setItems(prev => ...)` whenever next state depends on previous state.',
              'Keep context providers focused and wrap handlers with `useCallback` to prevent child churn.',
              'Always clean up timers, subscriptions, and event listeners inside `useEffect` return functions.',
            ],
            conceptNotes: [
              {
                heading: 'Typed Context & Clean Effect Cleanup',
                body: 'Always include cleanup functions when registering timers or browser listeners in React effects.',
                codeSnippet: `interface FilterProps {
  query: string;
  onQueryChange: (next: string) => void;
}
export function SearchInput({ query, onQueryChange }: FilterProps) {
  return (
    <input
      value={query}
      onChange={(e) => onQueryChange(e.target.value)}
      placeholder="Search courses..."
    />
  );
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Set up a strict React + TypeScript project and inspect JSX prop type checking.',
                'Type component props, optional defaults, children slots, and union variants cleanly.',
                'Manage immutable arrays and objects in useState without mutating state directly.',
                'Type form submission and input change events accurately with React.FormEvent and ChangeEvent.',
                'Synchronize external browser APIs cleanly in useEffect with reliable cleanup handlers.',
                'Share session and progress state globally with typed React Context and custom hooks.',
                'Use useRef for mutable timer IDs, DOM focus targets, and imperative media handles.',
                'Optimize expensive list filtering cleanly using useMemo and stable primitive dependencies.',
              ],
              5400
            ),
          },
          {
            id: 'fs-nextjs-fullstack',
            title: 'Next.js Full Stack — App Router, Server Components & APIs',
            durationSec: 5400,
            videoUrl: VIDEOS.NEXT_FULL,
            summary:
              'Master Next.js App Router layouts, Server vs Client Component boundaries, dynamic routes, server data fetching, and route handlers.',
            objectives: [
              'Keep database queries and secrets inside Server Components and `/app/api/*` routes.',
              'Push `"use client"` boundaries down to interactive leaf controls.',
              'Implement loading boundaries, metadata SEO, and dynamic route segments cleanly.',
            ],
            keyTakeaways: [
              'Server Components ship zero component JavaScript to the browser bundle.',
              'Never prefix private API keys or database credentials with `NEXT_PUBLIC_`.',
              'Pass Server Components as `children` into Client wrappers instead of importing them directly.',
              'Use Next.js Route Handlers (`route.ts`) to expose validated JSON endpoints.',
            ],
            conceptNotes: [
              {
                heading: 'Next.js App Router API Handler',
                body: 'Keep secrets server-side inside `app/api/*/route.ts` and validate incoming request bodies before running queries.',
                codeSnippet: `import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body?.courseId || typeof body.courseId !== 'string') {
    return NextResponse.json({ error: 'Invalid courseId' }, { status: 400 });
  }
  return NextResponse.json({ ok: true, courseId: body.courseId });
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand file-based App Router conventions: page.tsx, layout.tsx, loading.tsx, and route.ts.',
                'Compare React Server Components with Client Components marked by use client.',
                'Fetch data directly inside async Server Components without client waterfall delays.',
                'Compose Server JSX inside Client drawer or layout shells via the children slot pattern.',
                'Build REST endpoints with GET and POST handlers inside app/api route files.',
                'Configure dynamic metadata titles and OpenGraph tags cleanly in app/layout.tsx.',
                'Optimize images with Next Image width, height, and remotePatterns configuration.',
                'Build and verify a production Next.js deployment bundle with zero client bundle leaks.',
              ],
              5400
            ),
          },
        ],
      },
      {
        id: 'fs-mod-4',
        title: 'Module 4: Backend APIs, Databases & Deployment',
        description:
          'Build Express REST servers, model PostgreSQL relational databases, and package everything inside Docker containers.',
        lessons: [
          {
            id: 'fs-node-express',
            title: 'Node.js & Express REST APIs, Middleware & Auth',
            durationSec: 16200,
            videoUrl: VIDEOS.NODE_EXPRESS,
            summary:
              'Complete Node.js and Express.js backend course covering event-driven I/O, modular routers, authentication, validation middleware, and structured JSON errors.',
            objectives: [
              'Build modular Express routers separating HTTP validation, business logic, and data access.',
              'Implement authentication middleware, CORS configuration, and centralized error handlers.',
              'Handle async route errors safely without crashing the Node process.',
            ],
            keyTakeaways: [
              'Register the four-argument `(err, req, res, next)` middleware last so every route error lands there.',
              'Never leak stack traces or internal DB errors in 500 responses to production clients.',
              'Validate request bodies, query params, and URL params before touching database queries.',
              'Return consistent HTTP status codes: 201 Created, 400 Validation, 401 Auth, 404 Not Found.',
            ],
            conceptNotes: [
              {
                heading: 'Modular Express Router & Error Guard',
                body: 'Wrap async handlers cleanly and centralize error formatting in one terminal middleware.',
                codeSnippet: `app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Trace how Node.js executes non-blocking file and network I/O on top of libuv.',
                'Read and serve files, streams, and raw HTTP payloads with core Node modules.',
                'Build an Express application with JSON body parsing, static assets, and custom logging.',
                'Organize route parameters, query filters, and modular Express Router files.',
                'Implement JWT or session middleware to protect private learner API endpoints.',
                'Validate incoming JSON payloads and return structured 400 validation messages.',
                'Catch async database errors cleanly and forward them to centralized error middleware.',
                'Test every CRUD endpoint end-to-end with realistic payloads and error cases.',
              ],
              16200
            ),
          },
          {
            id: 'fs-postgres-sql',
            title: 'PostgreSQL Relational Schemas & SQL Joins',
            durationSec: 14400,
            videoUrl: VIDEOS.POSTGRES_FULL,
            summary:
              'Full PostgreSQL course covering relational table design, primary/foreign keys, parameterized queries, INNER/LEFT JOINs, aggregations, and transactions.',
            objectives: [
              'Normalize entities into tables connected by foreign keys and ON DELETE integrity rules.',
              'Write complex SQL joins, GROUP BY aggregations, and window calculations fluently.',
              'Prevent SQL injection 100% by using parameterized placeholders ($1, $2).',
            ],
            keyTakeaways: [
              'Parameterized queries keep SQL structure completely isolated from user-supplied values.',
              'Use `INNER JOIN` for strict matches and `LEFT JOIN` to preserve parent rows with zero children.',
              'Enforce `NOT NULL`, `UNIQUE`, and `CHECK` constraints at the database level as your last line of defense.',
              'Wrap multi-row updates in `BEGIN ... COMMIT` transactions so partial failures roll back cleanly.',
            ],
            conceptNotes: [
              {
                heading: 'Parameterized Enrollment & Progress Query',
                body: 'Use numbered parameters (`$1`) and LEFT JOINs to fetch each course alongside learner completion stats.',
                codeSnippet: `SELECT c.id, c.title, COUNT(e.lesson_id) AS completed_count
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.id AND e.user_id = $1
GROUP BY c.id, c.title
ORDER BY c.title;`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Install PostgreSQL and connect with psql and Node database pools.',
                'Design normalized tables with serial or UUID primary keys and data constraints.',
                'Insert, update, and delete rows safely while enforcing foreign key references.',
                'Filter, sort, and paginate large result sets with LIMIT, OFFSET, and keyset cursors.',
                'Aggregate learner metrics using COUNT, SUM, AVG, GROUP BY, and HAVING.',
                'Combine multi-table data cleanly using INNER, LEFT, and many-to-many join tables.',
                'Protect data integrity during concurrent writes using BEGIN, COMMIT, and ROLLBACK.',
                'Export, migrate, and inspect database schemas ready for full-stack production.',
              ],
              14400
            ),
          },
          {
            id: 'fs-docker-deploy',
            title: 'Docker Containerization & Full Stack Shipping',
            durationSec: 10800,
            videoUrl: VIDEOS.DOCKER_3H,
            summary:
              'Learn Docker images, multi-stage Dockerfiles, volumes, networking, and container registries to ship reproducible full-stack apps anywhere.',
            objectives: [
              'Write lean multi-stage Dockerfiles that separate build dependencies from runtime images.',
              'Wire application containers to PostgreSQL and Redis using Docker bridge networks and healthchecks.',
              'Keep secrets out of image layers via runtime environment variables.',
            ],
            keyTakeaways: [
              'Copy `package.json` and lockfiles before application source code so `npm ci` stays cached.',
              'Use `.dockerignore` to keep `node_modules`, `.git`, and `.env` out of build contexts.',
              'Multi-stage builds shrink Node production images by excluding build tools and dev dependencies.',
              'Run containers as a non-root user (`USER node`) in production for defense in depth.',
            ],
            conceptNotes: [
              {
                heading: 'Cache-Friendly Multi-Stage Dockerfile',
                body: 'Install dependencies before copying source files and ship only the compiled output in the final stage.',
                codeSnippet: `FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev
USER node
CMD ["npm", "start"]`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Compare containers vs virtual machines and see how Linux namespaces isolate processes.',
                'Pull base images, run containers, inspect logs, and exec into running environments.',
                'Understand union file systems and layer caching inside Dockerfiles.',
                'Order COPY instructions smartly so dependency installs are cached across code edits.',
                'Reduce final image footprints dramatically using multi-stage Alpine builds.',
                'Mount persistent named volumes so PostgreSQL survives container restarts.',
                'Connect full-stack web, API, and database services on an isolated bridge network.',
                'Tag, push, and verify production container images ready for cloud deployment.',
              ],
              10800
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-full-stack',
        title: 'Full Stack Web Developer Mastery Quiz',
        description:
          'Verify end-to-end mastery across HTML/CSS, TypeScript, React/Next.js, Express, PostgreSQL, and Docker.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-fs-1',
            type: 'multiple-choice',
            prompt: 'Why should `fetch()` callers explicitly check `if (!res.ok)` before parsing JSON?',
            options: [
              { id: 'a', text: 'HTTP 404/500 responses still resolve `fetch()` rather than throwing automatically' },
              { id: 'b', text: '`res.ok` automatically caches responses in localStorage' },
              { id: 'c', text: 'Browsers block `res.json()` unless `res.ok` is logged first' },
              { id: 'd', text: 'Only POST requests require checking status codes' },
            ],
            correctOptionId: 'a',
            explanation:
              '`fetch()` only rejects on network failures; HTTP 4xx and 5xx errors resolve with `res.ok === false`.',
          },
          {
            id: 'q-fs-2',
            type: 'multi-select',
            prompt: 'Which practices uphold full-stack production safety? (Select all that apply)',
            options: [
              { id: 'a', text: 'Validating external request payloads at runtime instead of trusting TypeScript types alone' },
              { id: 'b', text: 'Using parameterized SQL queries (`$1, $2`) instead of string interpolation' },
              { id: 'c', text: 'Keeping secret API keys out of `NEXT_PUBLIC_*` client variables' },
              { id: 'd', text: 'Copying `.env` secrets directly into public Docker image layers' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Runtime validation, parameterized SQL, and server-only secrets protect APIs; baking `.env` into Docker layers leaks credentials.',
          },
          {
            id: 'q-fs-3',
            type: 'drag-to-order',
            prompt: 'Order the optimal Docker build layer steps from top to bottom to preserve `npm ci` layer caching:',
            items: [
              { id: 'fs-3', text: 'COPY application source files and run npm run build' },
              { id: 'fs-1', text: 'FROM node:20-alpine and WORKDIR /app' },
              { id: 'fs-2', text: 'COPY package*.json and run npm ci' },
            ],
            correctOrder: ['fs-1', 'fs-2', 'fs-3'],
            explanation:
              'Copying manifests and installing dependencies before copying changing source files maximizes Docker layer cache hits.',
          },
          {
            id: 'q-fs-4',
            type: 'multiple-choice',
            prompt: 'Which SQL join preserves all course rows even when a learner has zero completed lessons?',
            options: [
              { id: 'a', text: 'LEFT JOIN' },
              { id: 'b', text: 'INNER JOIN' },
              { id: 'c', text: 'CROSS JOIN' },
              { id: 'd', text: 'RIGHT EXCLUDING JOIN' },
            ],
            correctOptionId: 'a',
            explanation:
              '`LEFT JOIN` retains every row from the left (`courses`) table with NULLs for unmatched right rows.',
          },
          {
            id: 'q-fs-5',
            type: 'multiple-choice',
            prompt: 'Where should a 4-argument Express error handler `(err, req, res, next)` be registered?',
            options: [
              { id: 'a', text: 'After all application routes and regular middleware' },
              { id: 'b', text: 'Before `express.json()` at the very top of the file' },
              { id: 'c', text: 'Inside each database table schema' },
              { id: 'd', text: 'Only on GET endpoints' },
            ],
            correctOptionId: 'a',
            explanation:
              'Express routes errors sequentially downward; registering the error handler last catches failures from every upstream route.',
          },
        ],
      },
    ],
  },

  // 2. SOFTWARE DEVELOPER
  {
    id: 'software-developer',
    title: 'Software Developer',
    subtitle:
      'Complete engineering roadmap: Git & Linux CLI, Python & OOP design, TypeScript contracts, DSA, SQL, ACID & System Architecture.',
    description:
      'Build rock-solid software engineering fundamentals independent of any single framework. You will progress from Git version control and Linux command-line fluency through Object-Oriented design, static typing, core data structures, async runtime models, relational databases, and scalable architecture.',
    category: 'System Design',
    level: 'Beginner',
    rating: 4.9,
    enrolledCount: 54100,
    durationMinutes: 1460,
    updatedAt: '2026-10-18',
    coverGradient: 'from-slate-900 via-indigo-950 to-slate-900',
    coverAccent: '#818CF8',
    coverMotif: 'compiler-waves',
    instructor: {
      name: 'David Chen',
      role: 'Staff Software Engineer',
      company: 'Stripe Alumni',
      bio: 'Mentored dozens of junior and mid-level engineers across developer tooling, payment reliability, and clean API engineering.',
      initials: 'DC',
      coursesCount: 3,
      studentsCount: 74200,
    },
    modules: [
      {
        id: 'sd-mod-1',
        title: 'Module 1: Developer Tooling, Git & Linux CLI',
        description:
          'Navigate Unix environments fluently, manage processes/permissions, and collaborate safely using Git branching and pull requests.',
        lessons: [
          {
            id: 'sd-git-github',
            title: 'Git & GitHub Workflows — Branching, Rebasing & PRs',
            durationSec: 3600,
            videoUrl: VIDEOS.GIT_CRASH,
            summary:
              'Complete Git & GitHub crash course covering commits, staging, feature branches, merge conflict resolution, rebasing, and clean team pull requests.',
            objectives: [
              'Create focused feature branches and write atomic, descriptive commits.',
              'Resolve merge conflicts cleanly and understand when to merge vs rebase.',
              'Recover safely from local mistakes using `git status`, `git diff`, and `git reflog`.',
            ],
            keyTakeaways: [
              'Never force-push rewritten history onto shared `main` branches.',
              'Keep pull requests small and focused so code reviewers can catch subtle logic bugs.',
              'Run tests locally before pushing commits to avoid blocking CI pipelines.',
              '`git reflog` records local HEAD movements and rescues accidentally reset commits.',
            ],
            conceptNotes: [
              {
                heading: 'Clean Feature Branch Workflow',
                body: 'Sync `main`, create a scoped branch, review staged diffs before committing, and open a pull request.',
                codeSnippet: `git checkout main && git pull origin main
git checkout -b feat/progress-sync
git add -p
git commit -m "Persist lesson timestamps safely"`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand distributed version control snapshots and how Git tracks content hashes.',
                'Initialize repositories, stage selective changes, and inspect diffs before committing.',
                'Create feature branches to isolate experimental work from stable releases.',
                'Push branches to GitHub and collaborate through structured pull request reviews.',
                'Resolve three-way merge conflicts accurately without losing teammate edits.',
                'Compare git merge vs git rebase to maintain a readable commit history.',
                'Inspect historical bugs using git log and git blame across changed files.',
                'Recover lost commits cleanly with git reflog and reset strategies.',
              ],
              3600
            ),
          },
          {
            id: 'sd-linux-cli',
            title: 'Linux Command Line, Shells, Processes & Permissions',
            durationSec: 18000,
            videoUrl: VIDEOS.LINUX_FULL,
            summary:
              'Full 5+ hour Linux engineering course covering file systems, pipes, grep/sed/awk, Unix permissions, systemd processes, SSH, and shell scripting.',
            objectives: [
              'Navigate directories, search logs with `grep`/`find`, and chain commands with Unix pipes.',
              'Manage Unix file ownership (`chown`), permission bits (`chmod`), and process signals.',
              'Write defensive Bash automation scripts with `set -euo pipefail`.',
            ],
            keyTakeaways: [
              'Everything in Linux—devices, sockets, directories—exposes a consistent file descriptor interface.',
              'Compose small single-purpose tools (`grep | sort | uniq -c`) instead of writing ad-hoc scripts.',
              'Apply least-privilege permissions (`600` for SSH keys, `755` for executables) rather than `777`.',
              'Use `ps`, `top`, `ss`, and `journalctl` to diagnose CPU, memory, and port conflicts quickly.',
            ],
            conceptNotes: [
              {
                heading: 'Safe Shell Scripting & Log Triage',
                body: 'Enable strict mode in Bash scripts and combine pipes to summarize error logs rapidly.',
                codeSnippet: `#!/usr/bin/env bash
set -euo pipefail

grep -i "ERROR" /var/log/app.log | awk '{print $1, $2}' | sort | uniq -c | head -n 10`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore the Linux filesystem hierarchy: /etc, /var, /usr, /home, and /proc.',
                'Navigate filesystems quickly and manage files, symlinks, and wildcards cleanly.',
                'Redirect stdout, stderr, and stdin streams cleanly through Unix pipes.',
                'Search codebases and multi-gigabyte logs using grep, ripgrep, find, and awk.',
                'Understand user/group/other read-write-execute bits with chmod and chown.',
                'Monitor running processes, background jobs, and memory pressure with ps and top.',
                'Inspect network sockets, ports, DNS lookups, and SSH remote server sessions.',
                'Automate repetitive developer tasks using defensive Bash scripts.',
              ],
              18000
            ),
          },
        ],
      },
      {
        id: 'sd-mod-2',
        title: 'Module 2: Core Programming, OOP & Static Typing',
        description:
          'Build clean, modular software with Python, Object-Oriented architecture, interfaces, and defensive type safety.',
        lessons: [
          {
            id: 'sd-python-core',
            title: 'Python Programming — Control Flow, Modules & File I/O',
            durationSec: 16200,
            videoUrl: VIDEOS.PYTHON_FULL,
            summary:
              'Full beginner-to-confident Python engineering course covering data types, control flow, functions, virtual environments, file I/O, and exception handling.',
            objectives: [
              'Structure readable functions with explicit type hints and clear return contracts.',
              'Isolate dependencies per project using virtual environments (`venv`).',
              'Handle files and external JSON safely with context managers (`with open(...)`).',
            ],
            keyTakeaways: [
              'Context managers (`with ...`) guarantee file handles and network sockets close even on errors.',
              'Avoid mutable default arguments like `def append(item, arr=[])`—default to `None`.',
              'Use sets and dicts for O(1) membership lookups instead of scanning lists repeatedly.',
              'Write specific `except ValueError` handlers instead of swallowing all errors with bare `except:`.',
            ],
            conceptNotes: [
              {
                heading: 'Safe Context Manager & Type Hints',
                body: 'Pair `with open` with typed dataclasses and explicit exceptions so failures remain traceable.',
                codeSnippet: `from pathlib import Path
import json

def load_config(path: Path) -> dict[str, str]:
    with path.open('r', encoding='utf-8') as f:
        return json.load(f)`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Install Python and configure isolated virtual environments per project.',
                'Work cleanly with strings, numbers, lists, tuples, dictionaries, and sets.',
                'Structure readable conditionals, loops, comprehensions, and helper functions.',
                'Trace scope rules and avoid mutable default parameter traps in Python functions.',
                'Handle expected runtime failures cleanly using try, except, else, and finally.',
                'Read and write CSV and JSON files safely using context managers.',
                'Organize reusable modules and packages with clean entry guards.',
                'Build a complete CLI utility combining file I/O, parsing, and unit checks.',
              ],
              16200
            ),
          },
          {
            id: 'sd-oop-design',
            title: 'Object-Oriented Programming & Clean Class Architecture',
            durationSec: 7200,
            videoUrl: VIDEOS.PYTHON_OOP,
            summary:
              'Deep dive into Object-Oriented Programming: classes, encapsulation, inheritance vs composition, polymorphism, and clean SOLID module boundaries.',
            objectives: [
              'Encapsulate invariants inside cohesive classes rather than scattering mutation across scripts.',
              'Prefer composition over deep inheritance hierarchies when modeling evolving software.',
              'Design polymorphic interfaces so components swap cleanly during testing.',
            ],
            keyTakeaways: [
              'Prefer composition ("has-a") over multi-level inheritance ("is-a") to avoid rigid coupling.',
              'Keep constructors simple and validate object invariants up front.',
              'Dependency injection lets tests swap real payment/email clients for fast in-memory fakes.',
              'Small cohesive classes with clear responsibilities are far easier to refactor safely.',
            ],
            conceptNotes: [
              {
                heading: 'Composition Over Deep Inheritance',
                body: 'Inject collaborator interfaces rather than subclassing concrete providers.',
                codeSnippet: `class NotificationService:
    def __init__(self, sender):
        self._sender = sender

    def notify_completion(self, email: str, course: str) -> None:
        self._sender.send(email, f"Completed {course}")`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Model real-world entities cleanly using classes, attributes, and methods.',
                'Enforce encapsulation and invariant validation inside constructors and properties.',
                'Distinguish class-level attributes from per-instance state safely.',
                'Compare inheritance hierarchies against flexible object composition patterns.',
                'Apply polymorphism and duck typing to decouple callers from concrete implementations.',
                'Override special dunder methods (__repr__, __eq__) for clean debugging and equality.',
                'Refactor procedural scripts into cohesive domain objects with single responsibilities.',
                'Write unit-testable services using constructor dependency injection.',
              ],
              7200
            ),
          },
          {
            id: 'sd-typescript-contracts',
            title: 'Static Typing, Interfaces & Defensive Error Handling',
            durationSec: 10800,
            videoUrl: VIDEOS.TS_FULL,
            summary:
              'Strengthen software reliability across JavaScript teams using TypeScript interfaces, strict null safety, generics, and Result-style error handling.',
            objectives: [
              'Prevent null/undefined crashes at compile time using strict null checking.',
              'Encode business rules directly into union types so invalid states cannot compile.',
              'Return explicit Result objects for expected domain errors instead of hidden throws.',
            ],
            keyTakeaways: [
              'Strict typing acts as living documentation and catches refactoring breakages immediately.',
              'Make illegal states unrepresentable by replacing boolean flags with tagged union variants.',
              'Validate all external environment vars and network JSON at application startup.',
              'Exhaustive switch checks with `never` notify you whenever a new union case is added.',
            ],
            conceptNotes: [
              {
                heading: 'Explicit Result Union Pattern',
                body: 'Return typed success/error results so callers are forced by the compiler to handle failures.',
                codeSnippet: `type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function divide(a: number, b: number): Result<number> {
  if (b === 0) return { ok: false, error: 'Division by zero' };
  return { ok: true, value: a / b };
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Eliminate null-pointer surprises with strictNullChecks and optional chaining.',
                'Define domain boundaries cleanly using readonly properties and interfaces.',
                'Model expected error outcomes cleanly with tagged union Result types.',
                'Verify exhaustive branch handling at compile time using never assertions.',
                'Write reusable typed data structures and utility functions with generics.',
                'Separate trusted internal domain models from untrusted external DTOs.',
                'Refactor untyped JavaScript modules incrementally to strict TypeScript.',
                'Combine static checks with unit tests to eliminate production regressions.',
              ],
              10800
            ),
          },
        ],
      },
      {
        id: 'sd-mod-3',
        title: 'Module 3: Data Structures, Algorithms & Runtime Mechanics',
        description:
          'Analyze time/space complexity, pick optimal data structures, and understand how event loops execute asynchronous tasks.',
        lessons: [
          {
            id: 'sd-dsa-foundations',
            title: 'Core Data Structures & Problem Solving',
            durationSec: 21600,
            videoUrl: VIDEOS.DSA_PY_12H,
            summary:
              'Comprehensive visual guide to arrays, hash tables, linked lists, binary search, trees, and Big-O complexity tradeoffs.',
            objectives: [
              'Measure time and memory growth using Big-O notation across nested and recursive functions.',
              'Choose between hash maps, arrays, stacks, queues, and trees based on access patterns.',
              'Implement binary search and divide-and-conquer cleanly without off-by-one bugs.',
            ],
            keyTakeaways: [
              'Replacing nested O(n²) loops with a hash set lookup drops runtime to O(n) immediately.',
              'Binary search halves the search space on sorted sequences to achieve O(log n) lookup.',
              'Understand amortized O(1) vs worst-case O(n) array resizing and hash collisions.',
              'Trace small edge inputs (empty, single item, duplicates) before coding any algorithm.',
            ],
            conceptNotes: [
              {
                heading: 'Bug-Free Binary Search Template',
                body: 'Use `mid = low + Math.floor((high - low) / 2)` and verify inclusive bounds carefully.',
                codeSnippet: `function binarySearch(nums: number[], target: number): number {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Analyze how runtime and memory scale with input size using Big-O notation.',
                'Master binary search over sorted arrays and monotonic search spaces.',
                'Compare contiguous arrays against pointer-based linked lists and dynamic resizing.',
                'Use hash maps and sets for instant O(1) frequency counting and deduplication.',
                'Apply stacks and queues to expression parsing, undo buffers, and BFS traversal.',
                'Understand recursion call stacks, base cases, and stack-overflow guardrails.',
                'Traverse binary trees systematically with preorder, inorder, and postorder visitors.',
                'Synthesize clean problem-solving habits for real engineering code and interviews.',
              ],
              21600
            ),
          },
          {
            id: 'sd-event-loop',
            title: 'Event Loop, Call Stack & Asynchronous Concurrency',
            durationSec: 1620,
            videoUrl: VIDEOS.EVENT_LOOP,
            summary:
              'Classic deep dive explaining the call stack, Web/Node APIs, microtask vs macrotask queues, and why synchronous CPU work stalls applications.',
            objectives: [
              'Trace exact execution order across synchronous stack frames, Promises, and `setTimeout`.',
              'Prevent UI freezes and server timeouts caused by heavy synchronous loops.',
              'Offload blocking CPU tasks cleanly to worker threads or background job queues.',
            ],
            keyTakeaways: [
              'The event loop drains the entire microtask queue (`Promise.then`) before every next macrotask.',
              '`setTimeout(fn, 0)` guarantees a minimum delay—never an exact execution millisecond.',
              'A single long synchronous loop blocks I/O callbacks and drops browser render frames.',
              'Break heavy work into async chunks or move CPU work off the main thread.',
            ],
            conceptNotes: [
              {
                heading: 'Microtask vs Macrotask Priority',
                body: 'Resolved Promises always execute before `setTimeout(..., 0)` callbacks because microtasks flush right after the call stack empties.',
                codeSnippet: `console.log('1: sync');
setTimeout(() => console.log('4: macrotask'), 0);
Promise.resolve().then(() => console.log('3: microtask'));
console.log('2: sync end');`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Visualize the single-threaded call stack pushing and popping synchronous frames.',
                'See why synchronous network calls freeze the entire browser UI or Node server.',
                'Track how browser Web APIs and libuv execute timers and sockets concurrently.',
                'Trace tasks moving from completion callbacks into the task queue.',
                'Observe how the event loop waits until the call stack is completely empty.',
                'Compare Promise microtasks with setTimeout macrotasks and render frames.',
                'Diagnose event-loop lag caused by massive JSON parsing or nested synchronous loops.',
                'Apply non-blocking batching and worker patterns to keep apps responsive.',
              ],
              1620
            ),
          },
        ],
      },
      {
        id: 'sd-mod-4',
        title: 'Module 4: Databases, ACID Reliability & System Architecture',
        description:
          'Persist data safely with SQL, ACID transactions, caching, load balancing, and scalable system design patterns.',
        lessons: [
          {
            id: 'sd-sql-databases',
            title: 'SQL Queries, Aggregations & Relational Design',
            durationSec: 14400,
            videoUrl: VIDEOS.SQL_FULL,
            summary:
              'Complete SQL and relational database course covering schema normalization, complex joins, subqueries, aggregations, and technical query problems.',
            objectives: [
              'Model real-world one-to-many and many-to-many relationships cleanly with join tables.',
              'Aggregate business metrics reliably with `GROUP BY`, `HAVING`, and `CASE` expressions.',
              'Audit query accuracy on NULL values (`IS NULL`, `COALESCE`) and outer joins.',
            ],
            keyTakeaways: [
              '`NULL` is never equal to `NULL` in SQL—always test with `IS NULL` or `IS NOT NULL`.',
              '`WHERE` filters rows before grouping; `HAVING` filters aggregated groups afterward.',
              'Model many-to-many relationships using a dedicated junction table with composite keys.',
              'Use `COALESCE()` to turn missing nullable columns into safe defaults cleanly.',
            ],
            conceptNotes: [
              {
                heading: 'Where vs Having Aggregation Query',
                body: 'Filter individual rows early with `WHERE` and filter grouped counts with `HAVING`.',
                codeSnippet: `SELECT department_id, COUNT(*) AS active_staff
FROM employees
WHERE active = TRUE
GROUP BY department_id
HAVING COUNT(*) >= 5
ORDER BY active_staff DESC;`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand relational tables, candidate keys, primary keys, and foreign keys.',
                'Write expressive SELECT queries with WHERE predicates, LIKE, IN, and ORDER BY.',
                'Handle SQL three-valued NULL logic accurately with IS NULL and COALESCE.',
                'Summarize datasets using COUNT, SUM, AVG, MIN, MAX, GROUP BY, and HAVING.',
                'Combine normalized tables using INNER, LEFT, and SELF joins.',
                'Write correlated subqueries and readable Common Table Expressions (WITH).',
                'Avoid redundancy anomalies through first, second, and third normal forms.',
                'Solve real-world reporting and technical interview SQL challenges.',
              ],
              14400
            ),
          },
          {
            id: 'sd-acid-reliability',
            title: 'ACID Transactions, Isolation Levels & Failure Recovery',
            durationSec: 1500,
            videoUrl: VIDEOS.ACID_MVCC,
            summary:
              'Understand Atomicity, Consistency, Isolation, and Durability in real databases alongside dirty reads, lost updates, and MVCC concurrency.',
            objectives: [
              'Explain how Write-Ahead Logs (WAL) preserve durability even during sudden power loss.',
              'Distinguish Read Committed, Repeatable Read, and Serializable isolation levels.',
              'Prevent double-spend race conditions using atomic conditional updates or row locks.',
            ],
            keyTakeaways: [
              'Atomicity guarantees all writes in a transaction succeed together or roll back cleanly.',
              'Never compute a balance in app memory and write it back blindly—use atomic SQL or `SELECT ... FOR UPDATE`.',
              'Durability relies on flushing WAL records to disk before acknowledging `COMMIT`.',
              'Choose isolation levels deliberately to balance concurrency throughput with correctness.',
            ],
            conceptNotes: [
              {
                heading: 'Atomic Balance Transfer Guard',
                body: 'Wrap debit and credit inside one transaction and verify funds atomically in SQL.',
                codeSnippet: `BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = $1 AND balance >= 100;
UPDATE accounts SET balance = balance + 100 WHERE id = $2;
COMMIT;`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Break down Atomicity, Consistency, Isolation, and Durability with concrete transfer examples.',
                'Trace how undo logs revert partial modifications whenever a transaction aborts.',
                'See why Read Uncommitted allows dirty reads of uncommitted sibling writes.',
                'Explore non-repeatable reads and phantom rows under Read Committed.',
                'Understand how PostgreSQL MVCC snapshots isolate readers without blocking writers.',
                'Prevent lost updates using atomic WHERE predicates or row-level locks.',
                'See how Write-Ahead Logging guarantees durability across sudden crashes.',
                'Select the right transaction boundary and isolation level for your feature.',
              ],
              1500
            ),
          },
          {
            id: 'sd-system-architecture',
            title: 'High-Level System Architecture & Scaling Basics',
            durationSec: 7200,
            videoUrl: VIDEOS.SYS_DESIGN,
            summary:
              'Complete system design primer covering DNS, load balancers, horizontal scaling, CDNs, read replicas, caching, and asynchronous queues.',
            objectives: [
              'Decompose a web product into stateless compute, caching, database, and queue tiers.',
              'Choose between vertical scaling, read replicas, sharding, and CDN edge caching.',
              'Identify single points of failure and design graceful degradation paths.',
            ],
            keyTakeaways: [
              'Keep application servers stateless by moving sessions out to Redis or databases.',
              'CDNs offload static assets and public cacheable reads close to users worldwide.',
              'Separate synchronous user-facing requests from slow background emails/PDFs via queues.',
              'Measure p95/p99 latency bottlenecks before adding distributed infrastructure.',
            ],
            conceptNotes: [
              {
                heading: 'Cache-Aside Read Pattern',
                body: 'Check fast in-memory cache first, hydrate from PostgreSQL on miss, and attach TTL expiration.',
                codeSnippet: `async function getCourseCached(id: string) {
  const hit = await redis.get(\`course:\${id}\`);
  if (hit) return JSON.parse(hit);
  const row = await db.query('SELECT * FROM courses WHERE id = $1', [id]);
  await redis.set(\`course:\${id}\`, JSON.stringify(row), 'EX', 300);
  return row;
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Trace a user request end-to-end across DNS resolution, TLS handshakes, and reverse proxies.',
                'Scale web tiers horizontally behind Layer-7 load balancers and health checks.',
                'Keep API nodes stateless so traffic routes safely to any healthy instance.',
                'Reduce origin load dramatically using Content Delivery Networks for media assets.',
                'Accelerate hot database reads with Redis cache-aside and explicit invalidation TTLs.',
                'Scale read-heavy workloads using primary-replica database replication.',
                'Decouple slow work using message queues, worker pools, and dead-letter queues.',
                'Practice estimating throughput, storage, and bottleneck fixes on real architectures.',
              ],
              7200
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-software-dev',
        title: 'Software Developer Mastery Quiz',
        description:
          'Test your mastery across Git, Linux CLI, OOP, TypeScript safety, DSA, event loops, SQL, and ACID.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-sd-1',
            type: 'multiple-choice',
            prompt: 'Why should programmers prefer composition over deep inheritance hierarchies?',
            options: [
              { id: 'a', text: 'Composition swaps collaborator behaviors at runtime without rigid parent-child coupling' },
              { id: 'b', text: 'Composition disables garbage collection for faster loops' },
              { id: 'c', text: 'Inheritance is illegal in Python and TypeScript' },
              { id: 'd', text: 'Composition automatically converts scripts to SQL' },
            ],
            correctOptionId: 'a',
            explanation:
              'Injecting focused collaborator objects avoids fragile base-class breakage and makes unit testing trivial.',
          },
          {
            id: 'q-sd-2',
            type: 'multi-select',
            prompt: 'Which habits prevent production defects in software engineering? (Select all that apply)',
            options: [
              { id: 'a', text: 'Validating external JSON inputs before trusting static types' },
              { id: 'b', text: 'Wrapping file handles in context managers (`with open`) so failures clean up resources' },
              { id: 'c', text: 'Using `git reflog` or non-destructive branches instead of force-pushing shared `main`' },
              { id: 'd', text: 'Setting permissions to `chmod 777` on SSH keys' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Input validation, deterministic resource cleanup, and safe Git habits prevent outages; `chmod 777` exposes private keys.',
          },
          {
            id: 'q-sd-3',
            type: 'drag-to-order',
            prompt: 'Order the JavaScript runtime execution priority from earliest to latest:',
            items: [
              { id: 'sd-3', text: 'setTimeout macrotask callback' },
              { id: 'sd-1', text: 'Synchronous call stack statements' },
              { id: 'sd-2', text: 'Resolved Promise.then microtask' },
            ],
            correctOrder: ['sd-1', 'sd-2', 'sd-3'],
            explanation:
              'Synchronous frames finish first, then the entire microtask queue drains before the next macrotask executes.',
          },
          {
            id: 'q-sd-4',
            type: 'multiple-choice',
            prompt: 'What prevents lost-update race conditions when two users debit the same bank balance concurrently?',
            options: [
              { id: 'a', text: 'An atomic SQL `UPDATE ... WHERE balance >= amount` inside an ACID transaction' },
              { id: 'b', text: 'Reading the balance into JavaScript, subtracting, and running a blind UPDATE' },
              { id: 'c', text: 'Using `console.log` before each query' },
              { id: 'd', text: 'Switching from PostgreSQL to localStorage' },
            ],
            correctOptionId: 'a',
            explanation:
              'Checking and mutating in one atomic SQL statement or row lock prevents concurrent read-modify-write anomalies.',
          },
          {
            id: 'q-sd-5',
            type: 'multiple-choice',
            prompt: 'In SQL, what is the critical difference between `WHERE` and `HAVING`?',
            options: [
              { id: 'a', text: '`WHERE` filters individual rows before `GROUP BY`; `HAVING` filters grouped aggregates afterward' },
              { id: 'b', text: '`HAVING` runs only on INSERT statements' },
              { id: 'c', text: '`WHERE` supports strings while `HAVING` supports numbers' },
              { id: 'd', text: 'There is no difference; they are aliases' },
            ],
            correctOptionId: 'a',
            explanation:
              'Filtering rows early with `WHERE` narrows the working set before `GROUP BY` aggregates groups for `HAVING`.',
          },
        ],
      },
    ],
  },

  // 3. DATA SCIENTIST
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    subtitle:
      'Complete Data Science roadmap: Python, NumPy & Pandas, Exploratory Analysis, SQL Analytics, Statistics, ML & PyTorch.',
    description:
      'Go from raw messy datasets to validated predictive models and interactive visual insights. This complete four-module Data Scientist roadmap covers Python programming, NumPy/Pandas data wrangling, analytical SQL, statistical regression and gradient descent, decision trees, scikit-learn workflows, and PyTorch deep learning.',
    category: 'AI & Machine Learning',
    level: 'Beginner',
    rating: 4.9,
    enrolledCount: 51400,
    durationMinutes: 2590,
    updatedAt: '2026-10-14',
    coverGradient: 'from-emerald-950 via-slate-900 to-teal-900',
    coverAccent: '#34D399',
    coverMotif: 'vector-embedding',
    instructor: {
      name: 'Dr. Priya Nair',
      role: 'Lead Data Scientist',
      company: 'Databricks Guild',
      bio: 'Built experimentation platforms, churn prediction pipelines, and statistical forecasting engines at enterprise scale.',
      initials: 'PN',
      coursesCount: 3,
      studentsCount: 62100,
    },
    modules: [
      {
        id: 'ds-mod-1',
        title: 'Module 1: Python, NumPy & Pandas Data Wrangling',
        description:
          'Clean messy datasets, vectorize numerical arrays, aggregate DataFrames, and uncover trends visually.',
        lessons: [
          {
            id: 'ds-python-basics',
            title: 'Python Foundations for Data Workflows',
            durationSec: 14400,
            videoUrl: VIDEOS.PYTHON_FULL,
            summary:
              'Master Python syntax, data collections, functions, file parsing, and clean scripting habits tailored for analytical workflows.',
            objectives: [
              'Write clean Python functions and list/dict comprehensions for transforming tabular records.',
              'Handle missing keys, string cleaning, and CSV/JSON ingestion cleanly.',
              'Manage reproducible Jupyter and virtual environments.',
            ],
            keyTakeaways: [
              'List and dictionary comprehensions express clean row transformations concisely.',
              'Keep raw source datasets immutable and output transformed tables to new paths.',
              'Pin library versions in `requirements.txt` so analyses reproduce months later.',
              'Validate row counts and null rates right after loading external datasets.',
            ],
            conceptNotes: [
              {
                heading: 'Defensive Dataset Loader',
                body: 'Always inspect shape, dtypes, and missing counts immediately on ingest.',
                codeSnippet: `import pandas as pd

df = pd.read_csv('customer_churn.csv')
print(df.shape)
print(df.isna().sum())`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Set up Python notebooks and virtual environments cleanly for reproducible science.',
                'Master strings, numerical types, booleans, lists, dictionaries, and sets.',
                'Iterate cleanly and apply dictionary comprehensions for record normalization.',
                'Write modular helper functions with descriptive docstrings and type annotations.',
                'Parse CSV and JSON exports safely while trapping malformed rows.',
                'Inspect summary statistics and catch type mismatches early.',
                'Organize exploratory notebooks separately from reusable transformation modules.',
                'Verify data sanity checks before passing tables into modeling pipelines.',
              ],
              14400
            ),
          },
          {
            id: 'ds-numpy-pandas',
            title: 'Data Analysis with NumPy, Pandas & Visualization',
            durationSec: 7200,
            videoUrl: VIDEOS.DATA_ANALYSIS_PY,
            summary:
              'Hands-on data analysis covering NumPy broadcasting, Pandas filtering, groupby aggregations, missing-value imputation, and Matplotlib/Seaborn charts.',
            objectives: [
              'Replace slow Python row loops with vectorized NumPy and Pandas operations.',
              'Aggregate cohort retention and revenue metrics using `groupby`, `pivot_table`, and `merge`.',
              'Spot skewed distributions and outliers using histograms, box plots, and scatter matrices.',
            ],
            keyTakeaways: [
              'Vectorized NumPy operations execute in compiled C loops orders of magnitude faster than `iterrows()`.',
              'Use `.loc[]` and `.iloc[]` explicitly to avoid Pandas `SettingWithCopyWarning`.',
              'Always split train/test sets BEFORE computing imputation medians or scalers.',
              'Visualize raw distributions before blindly trusting single summary averages.',
            ],
            conceptNotes: [
              {
                heading: 'Vectorized Groupby & Clean Chaining',
                body: 'Chain `.assign()` and `.groupby()` to create readable, bug-free Pandas pipelines.',
                codeSnippet: `summary = (
    df.dropna(subset=['revenue'])
      .assign(margin=lambda d: (d['revenue'] - d['cost']) / d['revenue'])
      .groupby('region', as_index=False)['margin']
      .agg(['mean', 'count'])
)`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Compare Python lists with contiguous typed NumPy ndarrays and broadcasting.',
                'Load DataFrames and slice rows and columns cleanly using loc and iloc.',
                'Handle missing values, duplicate IDs, and timestamp parsing accurately.',
                'Compute cohort metrics with groupby aggregations, merges, and pivot tables.',
                'Create clean histograms, bar charts, and correlation heatmaps with Seaborn.',
                'Detect heavy-tailed distributions and extreme outlier data-entry errors.',
                'Avoid SettingWithCopyWarning using clean method chaining and explicit copies.',
                'Export cleaned analytical features ready for statistical modeling.',
              ],
              7200
            ),
          },
          {
            id: 'ds-python-datasci',
            title: 'Full Python Data Science & Exploratory Pipeline',
            durationSec: 21600,
            videoUrl: VIDEOS.PYTHON_DS_12H,
            summary:
              'Complete end-to-end Python Data Science bootcamp connecting NumPy, Pandas, Matplotlib, feature engineering, and baseline modeling.',
            objectives: [
              'Design a repeatable Exploratory Data Analysis (EDA) checklist on real datasets.',
              'Engineer numerical, date-based, and categorical features without target leakage.',
              'Build baseline benchmarks before tuning complex machine learning models.',
            ],
            keyTakeaways: [
              'Target leakage occurs when features include post-outcome information unavailable at prediction time.',
              'Always compare sophisticated models against a simple majority-class or mean baseline.',
              'One-hot encode nominal categories and scale numeric features inside cross-validation folds.',
              'Document data assumptions and known biases alongside every notebook.',
            ],
            conceptNotes: [
              {
                heading: 'Leakage-Free Scikit-Learn Pipeline',
                body: 'Encapsulate imputation, scaling, and encoding inside `ColumnTransformer` + `Pipeline` so validation folds stay clean.',
                codeSnippet: `from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

pipe = Pipeline([
    ('impute', SimpleImputer(strategy='median')),
    ('scale', StandardScaler()),
    ('clf', LogisticRegression()),
])`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Walk through a full Data Science lifecycle from business question to deployment.',
                'Profile raw columns, cardinality, missingness patterns, and unit inconsistencies.',
                'Generate domain-informed features from timestamps, ratios, and grouped statistics.',
                'Spot and eliminate target leakage before training predictive models.',
                'Partition data cleanly using stratified and time-aware train/validation splits.',
                'Assemble scikit-learn Pipelines so preprocessing fits strictly on training folds.',
                'Benchmark linear baselines against tree ensembles using consistent metrics.',
                'Communicate insights clearly with annotated charts and decision takeaways.',
              ],
              21600
            ),
          },
        ],
      },
      {
        id: 'ds-mod-2',
        title: 'Module 2: SQL & Relational Data Extraction',
        description:
          'Extract, join, and aggregate warehouse datasets directly in SQL and PostgreSQL before pulling data into Python.',
        lessons: [
          {
            id: 'ds-sql-analytics',
            title: 'Analytical SQL — Joins, Aggregations & Interview Patterns',
            durationSec: 14400,
            videoUrl: VIDEOS.SQL_FULL,
            summary:
              'Master analytical SQL querying across multi-table event logs, cohort funnels, joins, subqueries, and clean reporting.',
            objectives: [
              'Write multi-table joins and CTE pipelines to extract clean analytical datasets.',
              'Compute funnel conversion rates, retention cohorts, and rolling averages in SQL.',
              'Prevent accidental row multiplication during 1-to-many joins.',
            ],
            keyTakeaways: [
              'Pre-aggregate 1-to-many child tables inside a CTE before joining to avoid double-counting revenue.',
              'Push filtering and aggregation down into the database engine before loading into Pandas.',
              'CTEs (`WITH step AS (...)`) break complex analytical queries into readable stages.',
              'Always double-check join cardinality (`COUNT(*)` before and after joining).',
            ],
            conceptNotes: [
              {
                heading: 'CTE Cohort Conversion Query',
                body: 'Use readable CTEs to compute signups and 7-day activations without duplicating subqueries.',
                codeSnippet: `WITH signups AS (
  SELECT user_id, DATE_TRUNC('week', created_at) AS cohort_week
  FROM users
)
SELECT cohort_week, COUNT(*) AS total_users
FROM signups
GROUP BY cohort_week
ORDER BY cohort_week;`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Filter and inspect event-log tables directly in SQL before exporting CSV files.',
                'Group events by user, day, and product category using DATE_TRUNC and COUNT DISTINCT.',
                'Prevent fan-out row duplication when joining orders to order line items.',
                'Structure multi-stage funnel metrics cleanly using Common Table Expressions.',
                'Apply CASE WHEN expressions to build cohort segments and conversion flags.',
                'Handle missing activity days with LEFT JOINs against a calendar series.',
                'Verify totals against source-of-truth financial tables.',
                'Solve practical Data Science SQL interview tasks step by step.',
              ],
              14400
            ),
          },
          {
            id: 'ds-postgres-warehousing',
            title: 'PostgreSQL Queries & Dataset Preparation',
            durationSec: 7200,
            videoUrl: VIDEOS.POSTGRES_FULL,
            summary:
              'Use PostgreSQL constraints, views, types, and query performance techniques to prepare reliable feature tables.',
            objectives: [
              'Create clean SQL views and materialized tables for recurring analytical dashboards.',
              'Handle JSONB payloads, timestamps with time zones (`TIMESTAMPTZ`), and constraints.',
              'Connect PostgreSQL directly to Python analysis scripts cleanly.',
            ],
            keyTakeaways: [
              'Store timestamps as `TIMESTAMPTZ` in UTC and localize only at presentation time.',
              'Use `NUMERIC` (not floating-point `FLOAT`) for exact currency calculations.',
              'Materialized views cache heavy analytical aggregations for fast BI consumption.',
              'Document column units and grain clearly in every analytical table.',
            ],
            conceptNotes: [
              {
                heading: 'Exact Types & Materialized Feature View',
                body: 'Use `TIMESTAMPTZ` and `NUMERIC` for time-series and revenue columns.',
                codeSnippet: `CREATE MATERIALIZED VIEW weekly_revenue AS
SELECT DATE_TRUNC('week', paid_at AT TIME ZONE 'UTC') AS week_utc,
       SUM(amount_cents)::NUMERIC / 100 AS total_usd
FROM invoices
GROUP BY 1;`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Choose accurate PostgreSQL column types: NUMERIC, TIMESTAMPTZ, TEXT, and JSONB.',
                'Create reusable SQL views to standardize metric definitions across teams.',
                'Query semi-structured JSONB telemetry alongside structured user columns.',
                'Export reproducible feature snapshots directly into Python Pandas.',
                'Enforce NOT NULL and foreign key checks on curated analytical tables.',
                'Accelerate slow dashboard aggregations with targeted indexes.',
                'Refresh materialized views cleanly on scheduled pipelines.',
                'Connect SQL warehouses securely using environment credentials.',
              ],
              7200
            ),
          },
        ],
      },
      {
        id: 'ds-mod-3',
        title: 'Module 3: Statistics, Regression & Optimization',
        description:
          'Understand statistical variation, R-squared, residual diagnostics, and gradient descent optimization.',
        lessons: [
          {
            id: 'ds-linear-regression',
            title: 'Linear Regression, Variance & R-Squared',
            durationSec: 1620,
            videoUrl: VIDEOS.LINEAR_REG,
            summary:
              'Intuitive visual breakdown of least-squares fitting, residual error variance, R-squared, and statistical p-values.',
            objectives: [
              'Interpret R-squared as the fraction of variance explained relative to the mean baseline.',
              'Diagnose non-linearity, heteroscedasticity, and outliers via residual plots.',
              'Distinguish statistical significance (p-value) from practical effect size.',
            ],
            keyTakeaways: [
              'Least squares minimizes the sum of squared vertical residuals between points and the line.',
              'R-squared always rises when adding predictors—use Adjusted R-squared or CV RMSE instead.',
              'Inspect residual plots to spot curved relationships where linear models systematically underfit.',
              'Correlation does not imply causation without randomized or controlled identification.',
            ],
            conceptNotes: [
              {
                heading: 'Cross-Validated RMSE Check',
                body: 'Evaluate regression generalization with k-fold RMSE rather than training R-squared alone.',
                codeSnippet: `from sklearn.model_selection import cross_val_score
scores = cross_val_score(pipe, X, y, cv=5, scoring='neg_root_mean_squared_error')
print('CV RMSE:', -scores.mean())`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Compare predicting the simple sample mean vs fitting a sloped regression line.',
                'Compute vertical residuals and sum of squared residuals across candidate lines.',
                'Interpret R-squared as proportional reduction in prediction error variance.',
                'Calculate F-statistics and p-values to test whether relationships exceed random chance.',
                'Guard against spurious R-squared inflation by checking Adjusted R-squared.',
                'Inspect residual scatter plots for curved bias and non-constant variance.',
                'Extend simple linear regression cleanly to multiple features and interaction terms.',
                'Regularize correlated predictors with Ridge (L2) and Lasso (L1) penalties.',
              ],
              1620
            ),
          },
          {
            id: 'ds-gradient-descent',
            title: 'Gradient Descent Optimization & Step-Size Tuning',
            durationSec: 1440,
            videoUrl: VIDEOS.GRAD_DESC,
            summary:
              'Step-by-step walkthrough of loss surfaces, partial derivatives, learning-rate schedules, and stochastic mini-batch updates.',
            objectives: [
              'Derive how gradients point uphill so subtracting `lr * grad` descends toward minimum loss.',
              'Diagnose learning rates that are too large (divergence) vs too small (stalled training).',
              'Understand why feature scaling accelerates gradient descent convergence.',
            ],
            keyTakeaways: [
              'Unscaled features create elongated loss valleys that cause gradient descent to zig-zag slowly.',
              'Excessive learning rates overshoot the minimum and explode loss values.',
              'Mini-batch SGD adds helpful noise while utilizing parallel GPU/CPU vectorization.',
              'Momentum and Adam adapt step sizes smoothly across steep and flat directions.',
            ],
            conceptNotes: [
              {
                heading: 'Gradient Descent Parameter Update',
                body: 'Update weights iteratively in the opposite direction of the partial derivative of loss.',
                codeSnippet: `for epoch in range(200):
    preds = w * x + b
    err = preds - y
    dw = (2 / len(x)) * np.dot(err, x)
    db = (2 / len(x)) * np.sum(err)
    w -= lr * dw
    b -= lr * db`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Plot sum-of-squared-residuals loss curves across candidate intercept and slope weights.',
                'Compute derivatives to measure slope steepness at the current parameter point.',
                'Take adaptive steps proportional to gradient steepness rather than fixed increments.',
                'See why scaling features into comparable ranges dramatically speeds convergence.',
                'Trace divergence when the learning rate is set too high for the curvature.',
                'Scale optimization up to many parameters using partial-derivative gradients.',
                'Compare full-batch gradient descent with fast mini-batch stochastic gradient descent.',
                'Understand stopping criteria when gradient norms flatten near zero.',
              ],
              1440
            ),
          },
        ],
      },
      {
        id: 'ds-mod-4',
        title: 'Module 4: Machine Learning & Deep Neural Networks',
        description:
          'Train tree ensembles, evaluate imbalanced classifiers, and build neural networks in PyTorch.',
        lessons: [
          {
            id: 'ds-decision-trees',
            title: 'Decision Trees, Gini Impurity & Classification',
            durationSec: 1080,
            videoUrl: VIDEOS.DECISION_TREE,
            summary:
              'Clear conceptual guide to decision-tree splits, Gini impurity, entropy, overfitting via unconstrained depth, and Random Forest bagging.',
            objectives: [
              'Calculate weighted Gini impurity to choose optimal feature split thresholds.',
              'Prevent decision-tree overfitting using `max_depth`, `min_samples_leaf`, and pruning.',
              'Understand how Random Forests and Gradient Boosting reduce variance and bias.',
            ],
            keyTakeaways: [
              'Unconstrained trees memorize training noise—always constrain depth or leaf sizes.',
              'Random Forests average decorrelated bagged trees on random feature subsets to slash variance.',
              'Gradient Boosted Trees (XGBoost/LightGBM) fit residual errors sequentially for top tabular accuracy.',
              'Tree splits are invariant to monotonic feature scaling (no StandardScaler required).',
            ],
            conceptNotes: [
              {
                heading: 'Regularized Random Forest Classifier',
                body: 'Constrain depth and inspect out-of-bag or cross-validated PR-AUC on imbalanced targets.',
                codeSnippet: `from sklearn.ensemble import RandomForestClassifier
rf = RandomForestClassifier(n_estimators=200, max_depth=8, min_samples_leaf=5, random_state=42)`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Construct a classification tree root-to-leaf from mixed numeric and boolean features.',
                'Measure node purity quantitatively using Gini impurity and Shannon entropy.',
                'Select candidate numeric split thresholds by sorting values and scanning midpoints.',
                'Observe how unlimited depth causes severe overfitting on noisy edge samples.',
                'Prune and regularize trees via max_depth and min_samples_leaf constraints.',
                'Combine hundreds of bootstrapped trees into a low-variance Random Forest.',
                'Compare Random Forest bagging against sequential Gradient Boosted Trees.',
                'Interpret feature importances carefully alongside permutation validation scores.',
              ],
              1080
            ),
          },
          {
            id: 'ds-ml-complete',
            title: 'End-to-End Supervised & Unsupervised Machine Learning',
            durationSec: 18000,
            videoUrl: VIDEOS.ML_BEG_FULL,
            summary:
              'Comprehensive 5+ hour Machine Learning course spanning classification, regression, SVM, k-means clustering, PCA, precision/recall, and scikit-learn projects.',
            objectives: [
              'Select precision, recall, F1, PR-AUC, or ROC-AUC based on real business error costs.',
              'Apply unsupervised k-means clustering and PCA dimensionality reduction safely.',
              'Run clean train/validation/test workflows without peeking at test labels during tuning.',
            ],
            keyTakeaways: [
              'Accuracy misleads on imbalanced datasets—a 99% accuracy model can miss 100% of fraud cases.',
              'Keep a strictly untouched holdout test set for your final unbiased error estimate.',
              'Standardize features before PCA or distance-based clustering (k-means, k-NN).',
              'Calibrate predicted probabilities when downstream decisions rely on expected-value thresholds.',
            ],
            conceptNotes: [
              {
                heading: 'Threshold & Precision-Recall Evaluation',
                body: 'Evaluate confusion matrix tradeoffs directly rather than relying on default 0.50 cutoffs.',
                codeSnippet: `from sklearn.metrics import classification_report, average_precision_score
probs = pipe.predict_proba(X_val)[:, 1]
print('PR-AUC:', average_precision_score(y_val, probs))
print(classification_report(y_val, probs >= 0.35))`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Distinguish supervised regression/classification from unsupervised clustering tasks.',
                'Prepare clean feature matrices and stratified train/validation/test partitions.',
                'Build logistic regression classifiers and calibrate probability decision thresholds.',
                'Evaluate false positives and false negatives with confusion matrices and PR-AUC.',
                'Explore Support Vector Machines, margin maximization, and RBF kernel tricks.',
                'Discover hidden customer segments with k-means clustering and elbow diagnostics.',
                'Compress correlated high-dimensional features cleanly using PCA.',
                'Ship an end-to-end scikit-learn modeling pipeline with reproducible evaluation.',
              ],
              18000
            ),
          },
          {
            id: 'ds-pytorch-intro',
            title: 'Neural Networks & Modeling with PyTorch',
            durationSec: 14400,
            videoUrl: VIDEOS.PYTORCH_FULL,
            summary:
              'Complete PyTorch deep learning course covering tensor math, automatic differentiation, DataLoaders, neural network training loops, and GPU acceleration.',
            objectives: [
              'Manipulate PyTorch tensors, broadcasting shapes, and device placement (`cpu`/`cuda`).',
              'Write clean PyTorch training loops: zero_grad, forward, loss, backward, and optimizer step.',
              'Detect overfitting early by monitoring validation loss alongside training loss.',
            ],
            keyTakeaways: [
              'Always call `optimizer.zero_grad()` each batch so gradients do not accumulate unexpectedly.',
              'Switch between `model.train()` and `model.eval()` + `torch.no_grad()` during validation.',
              'Verify tensor shapes explicitly on every layer transition to prevent silent broadcasting bugs.',
              'Use `CrossEntropyLoss` directly on raw unnormalized logits without an extra Softmax layer.',
            ],
            conceptNotes: [
              {
                heading: 'Canonical PyTorch Training Step',
                body: 'Every PyTorch training iteration follows zero_grad -> forward -> loss -> backward -> step.',
                codeSnippet: `model.train()
for xb, yb in train_loader:
    optimizer.zero_grad()
    logits = model(xb)
    loss = criterion(logits, yb)
    loss.backward()
    optimizer.step()`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Create and reshape PyTorch tensors and move workloads cleanly onto GPU devices.',
                'Trace automatic differentiation (autograd) graphs with requires_grad=True.',
                'Build linear and multi-layer neural modules using torch.nn.Module.',
                'Stream mini-batches efficiently with Dataset and DataLoader iterators.',
                'Execute the standard training loop with zero_grad, backward, and Adam steps.',
                'Evaluate generalization cleanly inside model.eval() and torch.no_grad() blocks.',
                'Regularize deep networks with Dropout, BatchNorm, weight decay, and early stopping.',
                'Save and reload trained PyTorch state_dict checkpoints reliably.',
              ],
              14400
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-data-scientist',
        title: 'Data Scientist Mastery Quiz',
        description:
          'Validate your command of Pandas, SQL analytics, regression, gradient descent, trees, and PyTorch.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-ds-1',
            type: 'multiple-choice',
            prompt:
              'Why is it critical to split train and test sets BEFORE computing imputation medians or StandardScaler statistics?',
            options: [
              { id: 'a', text: 'Computing scalers on the full dataset leaks test-set distribution info into training (data leakage)' },
              { id: 'b', text: 'Pandas refuses to load CSV files unless split first' },
              { id: 'c', text: 'StandardScaler deletes validation rows automatically' },
              { id: 'd', text: 'Splitting afterward reduces float precision' },
            ],
            correctOptionId: 'a',
            explanation:
              'Preprocessors must fit strictly on training folds so validation scores reflect true unseen generalization.',
          },
          {
            id: 'q-ds-2',
            type: 'multi-select',
            prompt: 'Which statements about model evaluation and data modeling are true? (Select all that apply)',
            options: [
              { id: 'a', text: 'Accuracy alone is misleading on 99:1 imbalanced fraud datasets' },
              { id: 'b', text: 'Decision trees do not require feature scaling because splits test monotonic thresholds' },
              { id: 'c', text: 'Unscaled features slow gradient descent convergence by creating narrow loss valleys' },
              { id: 'd', text: 'Training R-squared automatically decreases if you add irrelevant noise features' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Imbalanced data needs PR-AUC/F1, trees are scale-invariant, and scaling speeds GD; training R-squared never decreases when adding features.',
          },
          {
            id: 'q-ds-3',
            type: 'drag-to-order',
            prompt: 'Order the five canonical PyTorch mini-batch training operations:',
            items: [
              { id: 'ds-4', text: 'loss.backward() to accumulate parameter gradients' },
              { id: 'ds-2', text: 'Forward pass logits = model(xb)' },
              { id: 'ds-5', text: 'optimizer.step() to update weights' },
              { id: 'ds-1', text: 'optimizer.zero_grad() to clear stale gradients' },
              { id: 'ds-3', text: 'Compute loss = criterion(logits, yb)' },
            ],
            correctOrder: ['ds-1', 'ds-2', 'ds-3', 'ds-4', 'ds-5'],
            explanation:
              'Clear old gradients, compute forward predictions and loss, backpropagate gradients, then step weights.',
          },
          {
            id: 'q-ds-4',
            type: 'multiple-choice',
            prompt: 'How do you prevent double-counting revenue when joining `orders` (1) to `order_items` (many) in SQL?',
            options: [
              { id: 'a', text: 'Pre-aggregate `order_items` per `order_id` in a CTE before joining to `orders`' },
              { id: 'b', text: 'Replace `LEFT JOIN` with `CROSS JOIN`' },
              { id: 'c', text: 'Remove the `GROUP BY` clause' },
              { id: 'd', text: 'Switch `NUMERIC` columns to `TEXT`' },
            ],
            correctOptionId: 'a',
            explanation:
              'Pre-aggregating child tables to 1-to-1 grain preserves exact parent row totals after joining.',
          },
          {
            id: 'q-ds-5',
            type: 'multiple-choice',
            prompt: 'What happens if the gradient descent learning rate is set far too high?',
            options: [
              { id: 'a', text: 'Parameter updates overshoot the minimum and loss oscillates or diverges to NaN' },
              { id: 'b', text: 'The model converts automatically into a Random Forest' },
              { id: 'c', text: 'Training stops with zero loss on the very first step' },
              { id: 'd', text: 'The test set grows larger than the training set' },
            ],
            correctOptionId: 'a',
            explanation:
              'Oversized steps jump past the valley floor to steeper opposite slopes, causing loss explosion.',
          },
        ],
      },
    ],
  },

  // 4. AI ENGINEER
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    subtitle:
      'Complete AI Engineering roadmap: PyTorch & Backprop, Transformers & LLM Internals, Vector DBs & RAG, LangGraph Agents & FastAPI.',
    description:
      'Build, evaluate, and serve modern production AI systems. This four-module AI Engineer curriculum covers deep learning foundations in PyTorch, Transformer self-attention and LLM internals, embeddings and Retrieval-Augmented Generation (RAG) from scratch, stateful LangGraph agents, and FastAPI inference microservices.',
    category: 'AI & Machine Learning',
    level: 'Intermediate',
    rating: 4.9,
    enrolledCount: 56700,
    durationMinutes: 1940,
    updatedAt: '2026-10-22',
    coverGradient: 'from-violet-950 via-slate-900 to-fuchsia-950',
    coverAccent: '#C084FC',
    coverMotif: 'neural-lattice',
    instructor: {
      name: 'Maya Lin',
      role: 'Staff Applied AI Engineer',
      company: 'Anthropic Ecosystem Fellows',
      bio: 'Architected hybrid search RAG pipelines, tool-using agent workflows, and low-latency LLM inference platforms.',
      initials: 'ML',
      coursesCount: 4,
      studentsCount: 81900,
    },
    modules: [
      {
        id: 'ai-mod-1',
        title: 'Module 1: Deep Learning & PyTorch Foundations',
        description:
          'Understand computational graphs, chain-rule backpropagation, and PyTorch neural network training.',
        lessons: [
          {
            id: 'ai-pytorch-core',
            title: 'Tensors, Autograd & Neural Networks in PyTorch',
            durationSec: 18000,
            videoUrl: VIDEOS.PYTORCH_FULL,
            summary:
              'Build neural networks from scratch in PyTorch: tensor broadcasting, autograd graphs, loss functions, regularization, and GPU batching.',
            objectives: [
              'Construct modular `nn.Module` architectures and inspect trainable parameter counts.',
              'Debug shape mismatches, gradient explosions, and mixed-precision training cleanly.',
              'Build reproducible training and validation pipelines for deep learning models.',
            ],
            keyTakeaways: [
              'Track tensor dimensions at every residual addition and projection layer.',
              'Gradient clipping (`clip_grad_norm_`) stabilizes deep Transformer and RNN training.',
              'Use `AdamW` (decoupled weight decay) instead of naive L2-penalized Adam for deep nets.',
              'Separate validation eval loops cleanly with `torch.no_grad()` to conserve VRAM.',
            ],
            conceptNotes: [
              {
                heading: 'Residual Block & Gradient Clipping',
                body: 'Residual connections preserve gradient magnitude across deep layers; clip norms before optimizer steps.',
                codeSnippet: `loss.backward()
torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)
optimizer.step()`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore PyTorch tensor storage, strides, and GPU acceleration.',
                'Trace dynamic computation graphs built automatically during forward passes.',
                'Build multi-layer perceptrons and convolutional networks with nn.Module.',
                'Initialize weights properly (Kaiming/Xavier) to keep activations stable at layer 1.',
                'Use LayerNorm and Residual connections to train deeper architectures smoothly.',
                'Apply AdamW weight decay and cosine learning-rate warmups.',
                'Prevent gradient explosions with clip_grad_norm_ in training loops.',
                'Export and benchmark trained PyTorch inference latency.',
              ],
              18000
            ),
          },
          {
            id: 'ai-backprop-math',
            title: 'Backpropagation & Chain-Rule Gradient Flow',
            durationSec: 900,
            videoUrl: VIDEOS.BACKPROP_INT,
            summary:
              'Geometric intuition for backpropagation: how cost gradients flow backward through weights, biases, and activations via the chain rule.',
            objectives: [
              'Trace local derivatives through addition, multiplication, and nonlinear activation gates.',
              'Diagnose vanishing gradients in saturated sigmoids vs ReLU/GELU activations.',
              'Verify custom autograd operations with finite-difference gradient checking.',
            ],
            keyTakeaways: [
              'Backpropagation caches forward activations to compute all parameter gradients in one backward pass.',
              'Addition gates distribute upstream gradients equally; multiply gates swap the other branch value.',
              'Zeroed gradients (`zero_grad`) prevent gradients from stacking across independent batches.',
              'Dead ReLUs or saturated sigmoids choke upstream gradient signal during deep training.',
            ],
            conceptNotes: [
              {
                heading: 'Chain Rule Local Gradient',
                body: 'Every node multiplies its upstream gradient by its local derivative.',
                codeSnippet: `# For z = x * y:
# dz/dx = y, dz/dy = x
grad_x += upstream_grad * y
grad_y += upstream_grad * x`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Define the scalar training loss landscape across millions of network weights.',
                'Understand why perturbing weights one by one is hopelessly slow compared to backprop.',
                'Visualize how each neuron requests increases or decreases from upstream weights.',
                'Trace chain-rule derivatives backward from output logits to hidden layers.',
                'See why summing requests across training examples yields the stochastic gradient.',
                'Compare sigmoid saturation against GELU and SwiGLU activation behavior.',
                'Understand how LayerNorm and skip connections preserve clean backward flow.',
                'Connect backpropagation intuition directly to PyTorch autograd.',
              ],
              900
            ),
          },
        ],
      },
      {
        id: 'ai-mod-2',
        title: 'Module 2: Transformers, Attention & LLM Internals',
        description:
          'Master Query-Key-Value self-attention, causal masking, tokenization, pretraining, and post-training alignment.',
        lessons: [
          {
            id: 'ai-attention-mech',
            title: 'Multi-Head Self-Attention Step-by-Step',
            durationSec: 1560,
            videoUrl: VIDEOS.ATTENTION,
            summary:
              'Visual deep dive into Queries, Keys, Values, scaled dot-product attention, causal triangular masking, and multi-head parallel subspace mixing.',
            objectives: [
              'Compute `softmax((Q K^T) / sqrt(d_k)) V` and explain why dividing by `sqrt(d_k)` stabilizes gradients.',
              'Apply causal `-inf` upper-triangular masks so autoregressive tokens cannot peek ahead.',
              'Explain how KV caching accelerates autoregressive token decoding.',
            ],
            keyTakeaways: [
              'Scaling by `1 / sqrt(d_k)` prevents huge dot products from saturating softmax into tiny gradients.',
              'Causal masking sets future attention scores to `-inf` prior to softmax during training.',
              'Multi-head attention lets separate heads track syntax, coreference, and entity links simultaneously.',
              'During inference, caching prior Key and Value tensors reduces per-token work from O(N²) to O(N).',
            ],
            conceptNotes: [
              {
                heading: 'Scaled Causal Self-Attention',
                body: 'Mask upper-triangle future positions with `-inf` before applying softmax.',
                codeSnippet: `scores = (Q @ K.transpose(-2, -1)) / math.sqrt(d_k)
scores = scores.masked_fill(causal_mask == 0, float('-inf'))
weights = torch.softmax(scores, dim=-1)
out = weights @ V`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'See why static word embeddings struggle with context-dependent polysemy.',
                'Project token embeddings into Query, Key, and Value vectors per head.',
                'Measure contextual relevance via dot products between Queries and Keys.',
                'Scale dot products by sqrt(d_k) to preserve healthy softmax variance.',
                'Apply causal -inf masks so tokens attend only to current and preceding context.',
                'Update residual token embeddings by weighting Value projections.',
                'Run multiple specialized attention heads in parallel and concatenate outputs.',
                'Accelerate token-by-token generation using KV caches.',
              ],
              1560
            ),
          },
          {
            id: 'ai-transformers-arch',
            title: 'Transformer Architecture, Embeddings & Logits',
            durationSec: 1620,
            videoUrl: VIDEOS.TRANSFORMERS,
            summary:
              'Trace the complete Transformer pipeline from BPE tokenization and rotary/positional embeddings through alternating Attention and MLP blocks to temperature sampling.',
            objectives: [
              'Explain how BPE subword tokenization affects code, math, and non-English token budgets.',
              'Trace the residual stream across alternating Self-Attention and Feed-Forward MLP layers.',
              'Tune temperature, top-k, and top-p decoding for deterministic extraction vs creative generation.',
            ],
            keyTakeaways: [
              'LLMs predict probability distributions over subword tokens—not words or characters.',
              'Feed-forward MLP layers store factual associations while Attention routes context.',
              'Temperature = 0 (greedy) gives repeatable structured JSON extraction; higher temperatures boost diversity.',
              'Context windows cap total input + output tokens and scale attention KV memory.',
            ],
            conceptNotes: [
              {
                heading: 'Temperature & Top-P Decoding',
                body: 'Lower temperature sharpens high-probability tokens for reliable tool calls and structured output.',
                codeSnippet: `scaled_logits = logits / max(temperature, 1e-5)
probs = torch.softmax(scaled_logits, dim=-1)
next_token = torch.multinomial(probs, num_samples=1)`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Break raw text into subword token IDs and lookup embedding vectors.',
                'Inject token order using positional and rotary embeddings (RoPE).',
                'Pass the residual stream cleanly through normalized Self-Attention blocks.',
                'Understand the Feed-Forward MLP expansion and contraction bottleneck.',
                'Repeat Transformer decoder blocks to build rich hierarchical representations.',
                'Unembed final hidden states into vocabulary-sized raw logits.',
                'Convert logits into token probabilities via softmax and temperature scaling.',
                'Control determinism and diversity with greedy, top-k, and nucleus top-p sampling.',
              ],
              1620
            ),
          },
          {
            id: 'ai-llm-deep-dive',
            title: 'Deep Dive into LLMs — Pretraining, RLHF & Reasoning',
            durationSec: 12660,
            videoUrl: VIDEOS.LLM_DEEP,
            summary:
              'Andrej Karpathy exhaustive 3.5-hour technical masterclass on the complete LLM lifecycle: web pretraining corpora, tokenization, SFT, RLHF, reasoning models, and tool use.',
            objectives: [
              'Distinguish base next-token predictors from instruction-tuned SFT and RL-aligned models.',
              'Explain hallucination mechanics and mitigate them with grounding, search, and verification.',
              'Design effective prompts that leverage chain-of-thought and tool-use compute budgets.',
            ],
            keyTakeaways: [
              'Pretraining compresses internet knowledge into weights; SFT teaches assistant conversation format.',
              'Reinforcement learning on verifiable rewards unlocks multi-step reasoning and self-correction.',
              'LLMs struggle with character-level tasks and exact arithmetic—offload those to Python/tools.',
              'Always give models explicit ground-truth context rather than relying on parametric memory.',
            ],
            conceptNotes: [
              {
                heading: 'LLM Training Stack Stages',
                body: 'Understand what each post-training stage adds so you know when to prompt, retrieve (RAG), or fine-tune.',
                codeSnippet: `# Stage 1: Pretraining -> Next-token prediction on trillions of tokens
# Stage 2: SFT -> Curated assistant dialogue demonstrations
# Stage 3: RLHF / RLVR -> Verifiable reasoning & preference optimization`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore how web-scale pretraining data is filtered, deduplicated, and tokenized.',
                'Understand BPE tokenization quirks on whitespace, numbers, and source code.',
                'Inspect base model completions vs helpful instruction-following behavior.',
                'Walk through Supervised Fine-Tuning (SFT) conversation templates and loss masking.',
                'See why hallucinations happen when models guess plausible continuations.',
                'Use web search, RAG, and code interpreters to ground model answers in real tools.',
                'Examine Reinforcement Learning from Verifiable Rewards and reasoning traces.',
                'Apply practical mental models to pick models, evals, and tool workflows.',
              ],
              12660
            ),
          },
        ],
      },
      {
        id: 'ai-mod-3',
        title: 'Module 3: Embeddings, Vector Databases & RAG Systems',
        description:
          'Design vector search pipelines, hybrid BM25 + semantic retrieval, reranking, and production RAG.',
        lessons: [
          {
            id: 'ai-building-blocks',
            title: 'Production AI Stack & Inference Architecture',
            durationSec: 1200,
            videoUrl: VIDEOS.AI_BLOCKS,
            summary:
              'Architectural tour of modern AI applications: model gateways, structured outputs, semantic caching, guardrails, and observability.',
            objectives: [
              'Architect resilient LLM API gateways with timeouts, retries, and fallback models.',
              'Enforce strict JSON Schema structured outputs for reliable UI and database integration.',
              'Instrument token usage, latency (TTFT), and offline eval regression suites.',
            ],
            keyTakeaways: [
              'Stream tokens to UI immediately to minimize perceived Time-To-First-Token (TTFT).',
              'Validate all model JSON responses with strict schema parsers before executing actions.',
              'Log retrieved chunks, prompts, and user feedback to build golden evaluation sets.',
              'Apply input/output guardrails and least-privilege scopes on every tool call.',
            ],
            conceptNotes: [
              {
                heading: 'Structured JSON Output Schema',
                body: 'Constrain LLM responses to typed schemas so downstream parsers never break.',
                codeSnippet: `const answerSchema = {
  type: 'object',
  properties: {
    answer: { type: 'string' },
    citations: { type: 'array', items: { type: 'string' } },
  },
  required: ['answer', 'citations'],
};`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Map the core architectural blocks of a production AI application.',
                'Add model routers and circuit breakers to handle rate limits and latency spikes.',
                'Use structured JSON output modes for reliable downstream tool execution.',
                'Cache identical semantic prompts and embeddings to cut cost and latency.',
                'Protect users with prompt-injection checks and PII redaction guardrails.',
                'Trace Time-To-First-Token, total cost, and citation accuracy in telemetry.',
                'Curate real production failures into automated evaluation test suites.',
                'Iterate systematically from baseline prompts to retrieval and fine-tuning.',
              ],
              1200
            ),
          },
          {
            id: 'ai-vector-databases',
            title: 'Vector Databases, HNSW Indexing & Semantic Search',
            durationSec: 900,
            videoUrl: VIDEOS.VECTOR_DB,
            summary:
              'Understand dense embeddings, cosine similarity vs dot product, HNSW approximate nearest-neighbor graphs, and metadata pre-filtering.',
            objectives: [
              'Compare exact flat scan against HNSW graph indexing for million-scale retrieval.',
              'Combine semantic dense embeddings with sparse BM25 keyword search via Reciprocal Rank Fusion.',
              'Filter documents securely by tenant ID and access permissions inside vector queries.',
            ],
            keyTakeaways: [
              'Dense embeddings capture synonyms, while BM25 catches exact part numbers and error codes.',
              'Reciprocal Rank Fusion merges keyword and vector rankings cleanly without fragile score scaling.',
              'Never mix embeddings from different models inside the same vector index.',
              'Enforce tenant/ACL metadata filters BEFORE ranking top-K chunks.',
            ],
            conceptNotes: [
              {
                heading: 'Reciprocal Rank Fusion (RRF)',
                body: 'Merge sparse BM25 and dense vector ranks cleanly using `1 / (k + rank)`.',
                codeSnippet: `def rrf_merge(dense_ids: list[str], bm25_ids: list[str], k: int = 60):
    scores: dict[str, float] = {}
    for rank, doc_id in enumerate(dense_ids, start=1):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    for rank, doc_id in enumerate(bm25_ids, start=1):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    return sorted(scores.items(), key=lambda x: x[1], reverse=True)`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Represent text, code, and images as dense high-dimensional embedding vectors.',
                'Measure vector similarity accurately using cosine similarity and L2 distance.',
                'Scale similarity search cleanly using HNSW hierarchical navigable small-world graphs.',
                'Spot dense retrieval blind spots on rare acronyms, IDs, and exact identifiers.',
                'Fuse dense semantic results with sparse BM25 lexical search using RRF.',
                'Attach metadata filters for tenant isolation, date ranges, and document types.',
                'Upgrade precision by running a cross-encoder reranker on top-50 candidates.',
                'Evaluate Recall@K directly on labeled query-passage benchmarks.',
              ],
              900
            ),
          },
          {
            id: 'ai-rag-from-scratch',
            title: 'Retrieval-Augmented Generation (RAG) From Scratch',
            durationSec: 9000,
            videoUrl: VIDEOS.RAG_SCRATCH,
            summary:
              'Complete hands-on RAG course covering document chunking, indexing, query rewriting (Multi-Query, HyDE), routing, and self-corrective RAG.',
            objectives: [
              'Chunk documents cleanly at section/heading boundaries with overlapping context.',
              'Improve retrieval recall using query decomposition, Multi-Query expansion, and reranking.',
              'Evaluate RAG faithfulness and groundedness separately from retrieval Recall@K.',
            ],
            keyTakeaways: [
              'Naive fixed-character splits sever headings and code blocks—chunk semantically with overlap.',
              'Measure Retrieval Recall@K first; generation cannot recover facts retrieval missed.',
              'Require inline citations pointing to retrieved chunk IDs and reject unsupported claims.',
              'Use query routing and corrective grading loops when initial search hits low-relevance docs.',
            ],
            conceptNotes: [
              {
                heading: 'Grounded RAG Prompt Contract',
                body: 'Instruct the generator to cite retrieved chunk IDs and abstain when evidence is missing.',
                codeSnippet: `SYSTEM_PROMPT = """Answer using ONLY the numbered context chunks below.
Cite supporting chunks inline like [chunk_2].
If the context does not contain the answer, respond: "Insufficient evidence in indexed docs." """`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Trace the three pillars of RAG: Indexing, Retrieval, and Grounded Generation.',
                'Split markdown, PDFs, and code files preserving parent-document context.',
                'Compute embeddings and store indexed chunks inside a vector database.',
                'Rewrite ambiguous user queries with Multi-Query and HyDE expansion techniques.',
                'Route queries dynamically to SQL databases, vector stores, or web search.',
                'Grade retrieved passages for relevance before passing them to the LLM.',
                'Implement Self-RAG and Corrective RAG loops to catch unsupported answers.',
                'Score Retrieval Recall, Answer Relevance, and Faithfulness systematically.',
              ],
              9000
            ),
          },
        ],
      },
      {
        id: 'ai-mod-4',
        title: 'Module 4: AI Agents, Stateful Graphs & Microservices',
        description:
          'Orchestrate multi-step tool-using agents with LangGraph and deploy scalable Python inference APIs with FastAPI.',
        lessons: [
          {
            id: 'ai-langgraph-agents',
            title: 'Complex Stateful AI Agents with LangGraph',
            durationSec: 10800,
            videoUrl: VIDEOS.LANGGRAPH_FULL,
            summary:
              'Build controllable, cyclical AI agent workflows using typed state graphs, tool nodes, conditional routing, memory checkpoints, and human-in-the-loop approvals.',
            objectives: [
              'Model agent workflows explicitly as typed state nodes and conditional edges.',
              'Bound agent tool-call loops with max-iteration budgets and schema-validated tools.',
              'Pause sensitive actions (writes, emails, payments) for human-in-the-loop confirmation.',
            ],
            keyTakeaways: [
              'Prefer deterministic workflows where paths are known; reserve open agent loops for ambiguous tasks.',
              'Always enforce step/token caps so cyclic tool-error loops cannot burn infinite budget.',
              'Checkpoint graph state cleanly so long-running workflows resume after interrupts.',
              'Require explicit human approval before agents execute destructive or external side effects.',
            ],
            conceptNotes: [
              {
                heading: 'Bounded Stateful Agent Loop',
                body: 'Track iteration counts inside graph state and route cleanly to termination when max steps are reached.',
                codeSnippet: `def route_next(state: AgentState) -> str:
    if state['steps'] >= 6 or not state['pending_tool_calls']:
        return 'final_answer'
    return 'execute_tools'`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Compare single-turn chains against stateful cyclical agent graphs.',
                'Define strongly typed GraphState schemas shared across nodes and edges.',
                'Wire LLM reasoning nodes to validated Python tool-execution nodes.',
                'Route workflows dynamically using conditional edge functions.',
                'Build multi-step ReAct and Agentic RAG pipelines with self-correction.',
                'Add iteration caps and timeout guards to prevent runaway tool loops.',
                'Persist conversation memory and add human-in-the-loop checkpoints.',
                'Debug and trace every node transition cleanly in end-to-end runs.',
              ],
              10800
            ),
          },
          {
            id: 'ai-fastapi-serving',
            title: 'Serving AI & ML Backends with FastAPI Microservices',
            durationSec: 7200,
            videoUrl: VIDEOS.FASTAPI_MICRO,
            summary:
              'Serve high-concurrency Python AI backends using FastAPI, Pydantic validation, async streaming responses, background workers, and clean API contracts.',
            objectives: [
              'Validate request and response schemas automatically with Pydantic v2 models.',
              'Stream LLM tokens cleanly over Server-Sent Events (SSE) in async FastAPI endpoints.',
              'Offload heavy embedding/indexing jobs from HTTP handlers to background workers.',
            ],
            keyTakeaways: [
              'Never run blocking synchronous CPU/network code directly inside an `async def` FastAPI route.',
              'Load ML models once during FastAPI `lifespan` startup rather than per HTTP request.',
              'Use Server-Sent Events (`StreamingResponse`) to deliver responsive AI chat UX.',
              'Enforce authentication, rate limits, and payload size caps on every public AI endpoint.',
            ],
            conceptNotes: [
              {
                heading: 'FastAPI Streaming & Lifespan Pattern',
                body: 'Initialize clients once in `lifespan` and stream partial tokens asynchronously.',
                codeSnippet: `@app.post('/api/chat/stream')
async def stream_chat(req: ChatRequest):
    async def event_stream():
        async for chunk in llm_stream(req.prompt):
            yield f"data: {chunk}\\n\\n"
    return StreamingResponse(event_stream(), media_type='text/event-stream')`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Set up FastAPI with Pydantic v2 schema validation and automatic OpenAPI docs.',
                'Understand async def vs sync def threadpool execution inside Uvicorn workers.',
                'Load embedding models and HTTP pools safely inside FastAPI lifespan hooks.',
                'Stream incremental LLM token chunks using async generators and SSE.',
                'Offload slow PDF ingestion and indexing tasks to background message queues.',
                'Add per-user API key auth, rate limiting, and structured error payloads.',
                'Containerize FastAPI microservices cleanly with Docker health checks.',
                'Load-test latency and memory stability under concurrent inference requests.',
              ],
              7200
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-ai-engineer',
        title: 'AI Engineer Mastery Quiz',
        description:
          'Verify mastery across PyTorch, attention mechanisms, Transformers, Vector DBs, RAG, LangGraph agents, and FastAPI.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-ai-1',
            type: 'multiple-choice',
            prompt: 'Why does scaled dot-product attention divide `(Q K^T)` by `sqrt(d_k)` before `softmax`?',
            options: [
              { id: 'a', text: 'To prevent large dot products from pushing softmax into flat saturation zones with tiny gradients' },
              { id: 'b', text: 'To convert attention weights into integer token IDs' },
              { id: 'c', text: 'To double the context window length' },
              { id: 'd', text: 'To remove positional encodings from Keys' },
            ],
            correctOptionId: 'a',
            explanation:
              'Dividing by `sqrt(d_k)` keeps dot-product variance near 1 so softmax stays responsive during training.',
          },
          {
            id: 'q-ai-2',
            type: 'multi-select',
            prompt: 'Which practices improve production RAG accuracy and safety? (Select all that apply)',
            options: [
              { id: 'a', text: 'Combining dense embeddings with BM25 lexical search via Reciprocal Rank Fusion' },
              { id: 'b', text: 'Applying tenant/ACL metadata filters before ranking top-K results' },
              { id: 'c', text: 'Measuring retrieval Recall@K separately from answer faithfulness' },
              { id: 'd', text: 'Mixing chunks from incompatible embedding models inside the same vector index' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Hybrid search, pre-ranking ACL filters, and split evals boost RAG reliability; incompatible embedding spaces break cosine distance.',
          },
          {
            id: 'q-ai-3',
            type: 'drag-to-order',
            prompt: 'Order the Hybrid RAG request lifecycle from user query to verified UI response:',
            items: [
              { id: 'ai-3', text: 'Rerank candidates and generate grounded answer with inline chunk citations' },
              { id: 'ai-1', text: 'Apply tenant ACL filter and run hybrid dense + BM25 search' },
              { id: 'ai-2', text: 'Merge candidate passages with Reciprocal Rank Fusion' },
            ],
            correctOrder: ['ai-1', 'ai-2', 'ai-3'],
            explanation:
              'Retrieve securely first, fuse hybrid ranks, then rerank and generate grounded citations.',
          },
          {
            id: 'q-ai-4',
            type: 'multiple-choice',
            prompt: 'Why should autonomous LangGraph tool-using agent loops enforce a maximum step/iteration limit?',
            options: [
              { id: 'a', text: 'To prevent repeated tool-error cycles from looping infinitely and burning token budgets' },
              { id: 'b', text: 'Because Python lists only hold 5 items' },
              { id: 'c', text: 'To disable streaming responses' },
              { id: 'd', text: 'To turn off Pydantic schema validation' },
            ],
            correctOptionId: 'a',
            explanation:
              'Explicit step and cost caps ensure cyclical agent workflows terminate gracefully on stuck edge cases.',
          },
          {
            id: 'q-ai-5',
            type: 'multiple-choice',
            prompt: 'Where should heavy PyTorch/embedding models be initialized inside a FastAPI microservice?',
            options: [
              { id: 'a', text: 'Once during FastAPI `lifespan` startup and shared via app state' },
              { id: 'b', text: 'Reloaded from disk inside every individual POST request handler' },
              { id: 'c', text: 'Inside client-side browser CSS files' },
              { id: 'd', text: 'Inside a `SELECT` SQL query' },
            ],
            correctOptionId: 'a',
            explanation:
              'Loading models once on startup avoids multi-second cold loads and out-of-memory crashes under concurrent traffic.',
          },
        ],
      },
    ],
  },
];
