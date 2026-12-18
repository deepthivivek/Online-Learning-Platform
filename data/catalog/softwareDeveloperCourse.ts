import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';
import { softwareDeveloperFoundationModules } from './softwareDeveloperFoundationModules';

export const softwareDeveloperCourse: Course = {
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
      ...softwareDeveloperFoundationModules,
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
};
