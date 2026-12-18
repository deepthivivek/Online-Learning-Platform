import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';
import { fullStackDeveloperFoundationModules } from './fullStackDeveloperFoundationModules';

export const fullStackDeveloperCourse: Course = {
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
      ...fullStackDeveloperFoundationModules,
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
};
