import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';
import { backendEngineerFoundationModules } from './backendEngineerFoundationModules';

export const backendEngineerCourse: Course = {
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
      ...backendEngineerFoundationModules,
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
};
