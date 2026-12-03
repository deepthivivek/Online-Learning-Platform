import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from './videoCatalog';

export const CURRICULUM_GROUP_C: Course[] = [
  // 8. DATA ENGINEER & SQL ARCHITECT
  {
    id: 'data-engineer',
    title: 'Data Engineer & SQL Architect',
    subtitle:
      'Complete Data Engineering roadmap: SQL Modeling, PostgreSQL Internals & B+Trees, SARGable Tuning, Python/PySpark Batch & Kafka Streaming.',
    description:
      'Build scalable data warehouses, fast relational engines, and fault-tolerant streaming pipelines. This four-module Data Engineer & SQL Architect roadmap covers SQL querying and PostgreSQL modeling, disk-aware B+Tree storage engines and SARGable query tuning, Python Pandas & PySpark distributed ETL, and Apache Kafka real-time event pipelines.',
    category: 'Data Structures',
    level: 'Intermediate',
    rating: 4.8,
    enrolledCount: 29800,
    durationMinutes: 1680,
    updatedAt: '2026-10-15',
    coverGradient: 'from-slate-900 via-teal-950 to-emerald-950',
    coverAccent: '#2DD4BF',
    coverMotif: 'database-tables',
    instructor: {
      name: 'Liam Gallagher',
      role: 'Principal Data Platform Architect',
      company: 'Snowflake Partner Engineering',
      bio: 'Built petabyte-scale PostgreSQL warehouses, Spark lakehouse jobs, and low-latency Kafka streaming ingestion platforms.',
      initials: 'LG',
      coursesCount: 2,
      studentsCount: 38200,
    },
    modules: [
      {
        id: 'de-mod-1',
        title: 'Module 1: SQL Mastery & Relational Modeling',
        description:
          'Model clean relational and dimensional schemas and write expressive SQL analytical queries.',
        lessons: [
          {
            id: 'de-sql-foundations',
            title: 'SQL Query Foundations, Joins & Interview Patterns',
            durationSec: 14400,
            videoUrl: VIDEOS.SQL_FULL,
            summary:
              'Complete SQL bootcamp spanning joins, subqueries, window functions, schema modeling, and technical query challenges.',
            objectives: [
              'Write clean CTEs and window functions (`ROW_NUMBER()`, `LAG()`, `SUM() OVER ()`).',
              'Choose between normalized 3NF transactional tables and dimensional Star Schemas.',
              'Prevent fan-out metric inflation across multi-table warehouse joins.',
            ],
            keyTakeaways: [
              'Window functions compute running totals and rankings without collapsing rows like `GROUP BY`.',
              'Use `QUALIFY` or nested CTEs with `ROW_NUMBER()` to deduplicate CDC change-data logs cleanly.',
              'Define table grain explicitly (`one row per order_line`) before designing any warehouse fact table.',
              'Check NULL semantics (`COALESCE`, `IS DISTINCT FROM`) carefully in pipeline merge keys.',
            ],
            conceptNotes: [
              {
                heading: 'Deduplicating Event Logs with Window Functions',
                body: 'Keep the latest record per entity deterministically using `ROW_NUMBER() OVER (PARTITION BY ...)`.',
                codeSnippet: `WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) AS rn
  FROM stg_orders
)
SELECT * FROM ranked WHERE rn = 1;`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand relational keys, cardinality, and dimensional star schema design.',
                'Write readable multi-step data transformations using Common Table Expressions.',
                'Compute running totals and rankings smoothly with SQL window functions.',
                'Deduplicate latest event snapshots deterministically using ROW_NUMBER().',
                'Handle nullable join keys and slowly changing dimensions accurately.',
                'Compare INNER, LEFT, FULL OUTER, and anti-joins (NOT EXISTS).',
                'Validate row-count reconciliation checks between staging and curated marts.',
                'Solve real-world data engineering SQL interview problems cleanly.',
              ],
              14400
            ),
          },
          {
            id: 'de-postgres-admin',
            title: 'PostgreSQL Schemas, Constraints & Data Modeling',
            durationSec: 14400,
            videoUrl: VIDEOS.POSTGRES_FULL,
            summary:
              'Full PostgreSQL engineering course covering data types, schemas, foreign keys, partitioning, upserts (`ON CONFLICT`), and bulk loading.',
            objectives: [
              'Implement idempotent warehouse loads using `INSERT ... ON CONFLICT DO UPDATE`.',
              'Partition large time-series event tables by date range for fast retention drops.',
              'Enforce domain constraints cleanly with CHECK rules, UNIQUE keys, and foreign keys.',
            ],
            keyTakeaways: [
              'Idempotent `MERGE` or `ON CONFLICT` upserts ensure pipeline retries never duplicate rows.',
              'Range partitioning by month lets you drop old partitions instantly without slow `DELETE` vacuum bloat.',
              'Use `COPY` bulk streams rather than row-by-row inserts for million-row batch ingestion.',
              'Keep UTC `TIMESTAMPTZ` and exact `NUMERIC` precision across all financial pipelines.',
            ],
            conceptNotes: [
              {
                heading: 'Idempotent PostgreSQL Upsert',
                body: 'Re-running failed batch jobs safely overwrites existing primary keys without duplicates.',
                codeSnippet: `INSERT INTO daily_metrics (day_utc, course_id, completions)
VALUES ($1, $2, $3)
ON CONFLICT (day_utc, course_id)
DO UPDATE SET completions = EXCLUDED.completions;`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Design clean PostgreSQL schemas separating raw staging from curated marts.',
                'Enforce data quality directly with NOT NULL, UNIQUE, and CHECK constraints.',
                'Make ETL pipelines safe to retry using INSERT ON CONFLICT upserts.',
                'Load high-volume datasets rapidly via PostgreSQL COPY pipelines.',
                'Partition massive fact tables cleanly by ingestion date ranges.',
                'Drop stale partitions in milliseconds instead of locking tables with DELETE.',
                'Configure connection pools cleanly for scheduled batch and analytics queries.',
                'Audit table bloat, dead tuples, and autovacuum statistics.',
              ],
              14400
            ),
          },
        ],
      },
      {
        id: 'de-mod-2',
        title: 'Module 2: Storage Engines, B+Trees & Query Tuning',
        description:
          'Understand disk page I/O, B-Tree vs B+Tree internals, index-only covering scans, and SARGable SQL.',
        lessons: [
          {
            id: 'de-btree-storage',
            title: 'B-Tree vs B+Tree Pages & Disk-Aware Storage',
            durationSec: 2520,
            videoUrl: VIDEOS.BTREE_BPTREE,
            summary:
              'Deep dive into database page layouts, branching factor, B-Tree vs B+Tree leaf pointers, and random vs sequential disk I/O.',
            objectives: [
              'Explain why B+Trees pack more keys per internal page by moving row payloads to leaf pages.',
              'Trace why random UUIDv4 primary keys fragment B+Tree pages compared to monotonic UUIDv7/BIGINT keys.',
              'Estimate tree height (3–4 levels for 100M+ rows) from page size and key width.',
            ],
            keyTakeaways: [
              'Keeping internal nodes payload-free raises branching factor so billion-row trees stay 3–4 hops deep.',
              'Linked leaf nodes in B+Trees enable rapid sequential range scans (`BETWEEN`, `ORDER BY`).',
              'Monotonically increasing IDs (BIGINT or UUIDv7) append smoothly to the rightmost leaf page.',
              'Random UUIDv4 primary keys scatter inserts across cold pages, hurting buffer-pool cache hit rates.',
            ],
            conceptNotes: [
              {
                heading: 'Cache-Friendly Monotonic Primary Keys',
                body: 'Prefer `BIGINT GENERATED ALWAYS AS IDENTITY` or time-ordered UUIDv7 over random UUIDv4 for high-write B+Tree tables.',
                codeSnippet: `CREATE TABLE ledger_events (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  payload JSONB NOT NULL
);`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Explore 8KB database heap pages and why disk/SSD I/O dominates query latency.',
                'Compare binary search trees against high-fanout balanced B-Trees.',
                'See why moving row payloads out of internal nodes transforms B-Trees into B+Trees.',
                'Trace sequential linked-leaf traversal for fast BETWEEN and ORDER BY range queries.',
                'Watch random UUIDv4 inserts fragment buffer pools and trigger frequent page splits.',
                'Switch to sequential BIGINT or time-ordered UUIDv7 keys to keep hot pages cached.',
                'Compare OLTP B+Tree row stores against OLAP columnar Parquet storage.',
                'Connect storage engine geometry directly to schema design decisions.',
              ],
              2520
            ),
          },
          {
            id: 'de-pg-indexing',
            title: 'Composite Indexes, Covering Scans & EXPLAIN Plans',
            durationSec: 1080,
            videoUrl: VIDEOS.PG_INDEXING,
            summary:
              'Master composite index column ordering, `INCLUDE` covering columns, heap fetches, and `EXPLAIN (ANALYZE, BUFFERS)` inspection.',
            objectives: [
              'Read `EXPLAIN ANALYZE` node timings, row estimation errors, and shared buffer hits.',
              'Eliminate heap table lookups on hot dashboards using `INCLUDE (...)` covering indexes.',
              'Update stale planner statistics cleanly with `ANALYZE`.',
            ],
            keyTakeaways: [
              'Index-Only Scans skip the main table heap completely when `INCLUDE` covers all selected columns.',
              'Large mismatches between `estimated rows` and `actual rows` signal outdated `ANALYZE` stats.',
              'Check `Buffers: shared hit vs read` to measure real physical I/O savings.',
              'Avoid blind indexing—verify every new index against real `EXPLAIN (ANALYZE, BUFFERS)` plans.',
            ],
            conceptNotes: [
              {
                heading: 'Covering Index for Index-Only Scans',
                body: 'Add non-filter SELECT columns inside `INCLUDE` so queries never touch heap pages.',
                codeSnippet: `CREATE INDEX idx_enroll_cover
ON enrollments (user_id, course_id)
INCLUDE (completed_at, score_percent);`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Inspect query planner decisions with EXPLAIN (ANALYZE, BUFFERS).',
                'Compare Sequential Scan, Index Scan, Bitmap Index Scan, and Index-Only Scan.',
                'Order composite columns cleanly by equality selectivity first, then ranges.',
                'Attach INCLUDE payload columns to unlock zero-heap-fetch covering scans.',
                'Spot bad join algorithms caused by stale pg_statistic histograms.',
                'Understand visibility-map updates and why VACUUM enables Index-Only Scans.',
                'Benchmark query speedups before and after tuning real reporting queries.',
                'Audit unused indexes cleanly via pg_stat_user_indexes.',
              ],
              1080
            ),
          },
          {
            id: 'de-sargable-queries',
            title: 'Index Anti-Patterns & SARGable SQL Rewrites',
            durationSec: 1320,
            videoUrl: VIDEOS.INDEX_ANTIPATTERN,
            summary:
              'Discover why indexes get silently ignored on `DATE(col)`, `LOWER(col)`, leading `%wildcards`, and implicit casts—and how to rewrite queries cleanly.',
            objectives: [
              'Rewrite non-SARGable `WHERE` clauses so the database uses existing B-Tree indexes.',
              'Replace `LIKE "%term%"` sequential scans with trigram (`pg_trgm`) or full-text GIN indexes.',
              'Prevent implicit type coercion mismatches between application parameters and column types.',
            ],
            keyTakeaways: [
              'Wrapping an indexed column in a function (`YEAR(created_at) = 2026`) forces a full table scan.',
              'Replace date functions with half-open range predicates (`created_at >= "2026-01-01" AND < "2027-01-01"`).',
              'Use functional expression indexes (`CREATE INDEX ON users (LOWER(email))`) for case-insensitive lookups.',
              'Match query parameter types to exact column types so casts never disable index selection.',
            ],
            conceptNotes: [
              {
                heading: 'SARGable Half-Open Date Range',
                body: 'Keep the indexed column bare on the left side of comparison operators.',
                codeSnippet: `-- Slow (non-SARGable):
-- WHERE DATE(created_at) = '2026-10-01'

-- Fast (uses index on created_at):
WHERE created_at >= '2026-10-01T00:00:00Z'
  AND created_at <  '2026-10-02T00:00:00Z'`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Define Search ARGument-able (SARGable) predicates that preserve index ordering.',
                'See why wrapping columns in DATE(), LOWER(), or arithmetic disables B-Tree seeks.',
                'Convert date extractions into crisp half-open >= and < boundary intervals.',
                'Eliminate leading-wildcard LIKE queries with pg_trgm or full-text tsvector GIN indexes.',
                'Spot hidden OR / NOT IN anti-patterns that force costly sequential scans.',
                'Ensure numeric vs varchar parameter bindings never trigger implicit casts.',
                'Create targeted expression indexes when normalized lookups are unavoidable.',
                'Verify every rewrite directly in EXPLAIN ANALYZE.',
              ],
              1320
            ),
          },
        ],
      },
      {
        id: 'de-mod-3',
        title: 'Module 3: Python ETL & Distributed Batch Processing',
        description:
          'Transform datasets cleanly in Python Pandas and scale batch pipelines across clusters with Apache Spark (PySpark).',
        lessons: [
          {
            id: 'de-python-etl',
            title: 'Python Data Engineering & Pandas Transformations',
            durationSec: 7200,
            videoUrl: VIDEOS.DATA_ANALYSIS_PY,
            summary:
              'Build clean Python Extract-Transform-Load (ETL) scripts covering schema validation, vectorized Pandas joins, Parquet exports, and incremental watermarks.',
            objectives: [
              'Store curated analytical datasets in columnar Parquet format instead of slow bloated CSVs.',
              'Track high-watermark timestamps so incremental ETL jobs process only new records.',
              'Validate schema contracts and null thresholds before promoting transformed files.',
            ],
            keyTakeaways: [
              'Columnar Parquet compresses 5–10x smaller than CSV and preserves exact column data types.',
              'Design every batch ETL task to be idempotent—re-running for a date partition yields identical rows.',
              'Apply data quality assertions (row count > 0, no duplicate primary keys) as pipeline gates.',
              'Partition object-storage outputs cleanly by `year=/month=/day=` for fast analytical pruning.',
            ],
            conceptNotes: [
              {
                heading: 'Columnar Parquet Output with Partitioning',
                body: 'Write strongly typed columnar Parquet files instead of untyped CSVs.',
                codeSnippet: `df.to_parquet('s3://warehouse/events/dt=2026-10-15/part-0.parquet', index=False)`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Design modular Extract, Transform, Load stages with clean failure isolation.',
                'Validate incoming CSV and JSON schemas before loading downstream tables.',
                'Transform, clean, and enrich datasets rapidly using vectorized Pandas.',
                'Track incremental watermark cursors to avoid reprocessing full multi-year histories.',
                'Write partitioned columnar Parquet files preserving exact dtypes.',
                'Enforce automated data quality checks (uniqueness, freshness, non-nulls).',
                'Make every daily backfill job idempotent and safe to rerun.',
                'Log batch durations, row counts, and rejected quarantine records clearly.',
              ],
              7200
            ),
          },
          {
            id: 'de-pyspark-batch',
            title: 'Distributed Data Pipelines with PySpark & DataFrames',
            durationSec: 5400,
            videoUrl: VIDEOS.PYSPARK_FULL,
            summary:
              'Complete PySpark tutorial covering SparkSession architecture, lazy transformations vs actions, shuffles, broadcast joins, and Parquet lakehouse pipelines.',
            objectives: [
              'Distinguish lazy Spark transformations (`filter`, `select`) from eager actions (`count`, `write`).',
              'Avoid expensive cluster network shuffles using filter pushdown and `broadcast()` small-table joins.',
              'Diagnose data skew across unbalanced Spark partitions.',
            ],
            keyTakeaways: [
              'Minimize wide shuffles (`groupBy`, `join`) by filtering and pruning columns as early as possible.',
              'Use `broadcast(dim_df)` when joining massive fact tables with small lookup tables (<100MB).',
              'Never call `.collect()` on massive Spark DataFrames—it pulls terabytes onto the driver and crashes OOM.',
              'Keep partition sizes balanced (~128MB per partition) to avoid straggler tasks.',
            ],
            conceptNotes: [
              {
                heading: 'Shuffle-Free Broadcast Join in PySpark',
                body: 'Broadcast small dimension tables to every executor so large fact partitions never shuffle.',
                codeSnippet: `from pyspark.sql.functions import broadcast

joined = events_df.filter("event_type = 'complete'").join(
    broadcast(courses_dim_df), on='course_id', how='left'
)`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand Spark Driver, Executors, DAG scheduler, and lazy execution plans.',
                'Build PySpark DataFrame pipelines with clean schemas and column expressions.',
                'Trace narrow transformations vs wide network shuffles across cluster nodes.',
                'Eliminate giant shuffles by broadcasting small dimension lookup tables.',
                'Push filters and column projections directly into Parquet file scans.',
                'Spot straggler tasks caused by skewed join keys and fix them with salting.',
                'Avoid driver OOM crashes caused by careless .collect() calls.',
                'Write partitioned lakehouse tables ready for SQL and ML consumption.',
              ],
              5400
            ),
          },
        ],
      },
      {
        id: 'de-mod-4',
        title: 'Module 4: Real-Time Streaming & Search Storage',
        description:
          'Stream real-time telemetry with Apache Kafka and power sub-millisecond lookups with Redis and vector indexes.',
        lessons: [
          {
            id: 'de-kafka-pipelines',
            title: 'Event-Driven Streaming Pipelines with Apache Kafka',
            durationSec: 10800,
            videoUrl: VIDEOS.KAFKA_3H,
            summary:
              'Build fault-tolerant real-time data ingestion pipelines with Apache Kafka topics, partitions, schema evolution, consumer offsets, and exactly-once sinks.',
            objectives: [
              'Design backward-compatible event schemas so producers never break downstream data consumers.',
              'Handle late-arriving events and duplicate deliveries cleanly in streaming sinks.',
              'Route malformed events cleanly to dead-letter topics without stalling partition offsets.',
            ],
            keyTakeaways: [
              'Treat event topics as contracts—evolve schemas additively (optional fields) rather than breaking renames.',
              'Partition high-volume streams by entity key so related events process sequentially.',
              'Commit consumer offsets ONLY after writing downstream sink batches safely.',
              'Monitor consumer lag continuously so ingestion delays never go unnoticed.',
            ],
            conceptNotes: [
              {
                heading: 'Safe Consumer Offset Commit Order',
                body: 'Persist sink batches before advancing Kafka offsets so crashes reprocess rather than drop events.',
                codeSnippet: `# 1. Poll message batch from Kafka
# 2. Idempotent upsert batch into PostgreSQL / Lakehouse
# 3. Commit consumer offsets to broker`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Contrast scheduled batch ETL against continuous real-time Kafka streaming.',
                'Design clean topic naming, retention policies, and partition counts.',
                'Evolve event schemas backward-compatibly using Schema Registry principles.',
                'Scale parallel sink workers cleanly across consumer group partitions.',
                'Handle duplicate events cleanly with idempotent sink primary keys.',
                'Protect pipeline availability with Dead-Letter Topics for malformed records.',
                'Track consumer group lag and partition skew in production dashboards.',
                'Unify real-time Kafka streams with historical batch Parquet lakehouses (Lambda/Kappa).',
              ],
              10800
            ),
          },
          {
            id: 'de-redis-vector-store',
            title: 'Low-Latency Caching & Vector Storage Pipelines',
            durationSec: 900,
            videoUrl: VIDEOS.VECTOR_DB,
            summary:
              'Extend modern data platforms to serve feature stores in Redis and incremental semantic vector indexes for AI retrieval.',
            objectives: [
              'Keep online Redis feature stores and vector indexes synchronized with authoritative warehouse writes.',
              'Version embedding indexes cleanly so model upgrades never mix incompatible vector spaces.',
              'Expire stale cached aggregates safely via TTLs and change-data triggers.',
            ],
            keyTakeaways: [
              'Track source document content hashes so incremental vector pipelines only re-embed changed records.',
              'Separate offline warehouse storage (Parquet/Postgres) from low-latency online serving (Redis/Vector DB).',
              'Use blue/green index aliases when migrating to a new embedding model dimension.',
              'Attach strict tenant and timestamp metadata to every indexed vector chunk.',
            ],
            conceptNotes: [
              {
                heading: 'Content-Hash Incremental Indexing',
                body: 'Skip redundant embedding API calls when source chunk SHA-256 hashes have not changed.',
                codeSnippet: `if existing_hash == sha256(chunk.text):
    continue  # Skip unchanged document chunk`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Bridge traditional SQL warehouses with online low-latency AI and feature stores.',
                'Compute document content hashes for incremental delta indexing.',
                'Store chunk embeddings alongside structured tenant and timestamp metadata.',
                'Serve sub-10ms real-time user features from Redis hashes and sorted sets.',
                'Prevent stale search results by syncing deletes and updates cleanly.',
                'Migrate embedding models safely using zero-downtime alias swaps.',
                'Monitor indexing throughput, staleness lag, and retrieval recall.',
                'Deliver unified data platforms serving BI, ML, and AI apps together.',
              ],
              900
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-data-engineer',
        title: 'Data Engineer & SQL Architect Quiz',
        description:
          'Verify mastery across SQL window functions, PostgreSQL upserts, B+Tree storage, SARGable SQL, PySpark, and Kafka pipelines.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-de-1',
            type: 'multiple-choice',
            prompt: 'Why does `WHERE DATE(created_at) = "2026-10-01"` slow down a PostgreSQL query even when `created_at` has a B-Tree index?',
            options: [
              { id: 'a', text: 'Wrapping the indexed column in `DATE()` makes the predicate non-SARGable, forcing a full scan' },
              { id: 'b', text: 'PostgreSQL B-Trees cannot index timestamps' },
              { id: 'c', text: '`DATE()` automatically locks the entire table' },
              { id: 'd', text: 'B-Tree indexes only work on strings' },
            ],
            correctOptionId: 'a',
            explanation:
              'Rewriting as a bare half-open range `created_at >= ... AND created_at < ...` restores fast B-Tree index seeks.',
          },
          {
            id: 'q-de-2',
            type: 'multi-select',
            prompt: 'Which engineering practices make batch and streaming data pipelines resilient? (Select all that apply)',
            options: [
              { id: 'a', text: 'Using `INSERT ... ON CONFLICT DO UPDATE` so retried jobs stay idempotent' },
              { id: 'b', text: 'Persisting Spark outputs as partitioned columnar Parquet rather than raw CSV' },
              { id: 'c', text: 'Committing Kafka consumer offsets strictly AFTER sink writes succeed' },
              { id: 'd', text: 'Calling `.collect()` on 500GB PySpark tables onto the driver node' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Idempotent upserts, Parquet storage, and post-write offset commits guarantee reliability; `.collect()` on huge tables crashes the driver OOM.',
          },
          {
            id: 'q-de-3',
            type: 'drag-to-order',
            prompt: 'Order the safe Kafka consumer processing sequence to guarantee at-least-once durability:',
            items: [
              { id: 'de-3', text: 'Commit processed partition offset to Kafka broker' },
              { id: 'de-1', text: 'Poll message batch from assigned Kafka partitions' },
              { id: 'de-2', text: 'Execute idempotent sink write into PostgreSQL / Lakehouse' },
            ],
            correctOrder: ['de-1', 'de-2', 'de-3'],
            explanation:
              'Only commit offsets after data is safely persisted downstream so crashes replay rather than lose events.',
          },
          {
            id: 'q-de-4',
            type: 'multiple-choice',
            prompt: 'Why do B+Trees achieve higher branching factor and faster range scans than classic B-Trees?',
            options: [
              { id: 'a', text: 'Internal nodes store only routing keys (no row payloads) and leaf nodes link sequentially' },
              { id: 'b', text: 'B+Trees store every row unsorted in a flat CSV file' },
              { id: 'c', text: 'B+Trees delete leaf pointers after every read' },
              { id: 'd', text: 'B+Trees skip root pages entirely' },
            ],
            correctOptionId: 'a',
            explanation:
              'Payload-free internal pages pack far more keys per 8KB block, keeping tree depth shallow while linked leaves speed range scans.',
          },
          {
            id: 'q-de-5',
            type: 'multiple-choice',
            prompt: 'In PySpark, when does `broadcast(small_df)` dramatically accelerate a join?',
            options: [
              { id: 'a', text: 'When joining a huge fact table against a small lookup table that fits cleanly on each executor' },
              { id: 'b', text: 'When both tables are multiple terabytes each' },
              { id: 'c', text: 'When you want to force maximum network shuffling' },
              { id: 'd', text: 'Only when writing CSV headers' },
            ],
            correctOptionId: 'a',
            explanation:
              'Broadcasting replicates the small lookup table once to executors, completely avoiding shuffling the massive fact table.',
          },
        ],
      },
    ],
  },

  // 9. ALGORITHMS & DATA STRUCTURES MASTERY
  {
    id: 'algorithms-dsa-mastery',
    title: 'Algorithms & Data Structures Mastery',
    subtitle:
      'Complete DSA roadmap: Big-O & Linear Structures, Trees/Tries/Heaps, Graph Traversals, Topological Sort, Shortest Paths & Dynamic Programming.',
    description:
      'Build lasting algorithmic intuition for high-scale engineering and top technical interviews. This four-module Algorithms & Data Structures Mastery roadmap takes you from Big-O analysis, arrays, hash maps, and stacks/queues through BSTs, Tries, and Heaps, into BFS/DFS, Topological Sort, Dijkstra, Union-Find, and Dynamic Programming.',
    category: 'Data Structures',
    level: 'Intermediate',
    rating: 4.9,
    enrolledCount: 46200,
    durationMinutes: 1320,
    updatedAt: '2026-10-19',
    coverGradient: 'from-indigo-950 via-slate-900 to-purple-950',
    coverAccent: '#A78BFA',
    coverMotif: 'graph-nodes',
    instructor: {
      name: 'Kenji Takahashi',
      role: 'Staff Algorithms Engineer',
      company: 'Routing & Search Systems',
      bio: 'Built low-latency autocomplete engines, route planners, and competitive programming curricula.',
      initials: 'KT',
      coursesCount: 3,
      studentsCount: 61500,
    },
    modules: [
      {
        id: 'dsa-mod-1',
        title: 'Module 1: Complexity, Arrays, Hash Maps & Linear Structures',
        description:
          'Master Big-O analysis, sliding windows, two pointers, hash tables, linked lists, stacks, and queues.',
        lessons: [
          {
            id: 'dsa-python-complete',
            title: 'Visual Data Structures & Complexity Analysis in Python',
            durationSec: 21600,
            videoUrl: VIDEOS.DSA_PY_12H,
            summary:
              'Complete visual Python DSA bootcamp covering Big-O growth, binary search, linked lists, hash tables, sorting, and recursion.',
            objectives: [
              'Compute tight time and auxiliary space complexity for iterative and recursive solutions.',
              'Apply two-pointer and sliding-window patterns to compress O(n²) brute force into O(n).',
              'Solve collision handling, monotonic stacks, and recursive tree-height invariants cleanly.',
            ],
            keyTakeaways: [
              'Always state both time complexity and extra space complexity (including recursion call-stack depth).',
              'Sliding window maintains valid subarray invariants in O(n) total operations.',
              'Hash tables give O(1) average lookup—ideal for two-sum, grouping, and frequency maps.',
              'Merge sort guarantees O(n log n) worst-case stability while quicksort averages O(n log n) in-place.',
            ],
            conceptNotes: [
              {
                heading: 'O(n) Sliding Window Template',
                body: 'Expand right pointer each step and shrink left pointer only while the window invariant breaks.',
                codeSnippet: `function maxSubarrayLength(nums: number[], limit: number): number {
  let left = 0, sum = 0, best = 0;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum > limit) {
      sum -= nums[left++];
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Analyze algorithm scaling with Big-O, Omega, and Theta complexity bounds.',
                'Master binary search on rotated arrays and monotonic answer spaces.',
                'Apply two-pointer and sliding-window techniques for O(n) subarray scans.',
                'Understand dynamic array resizing amortized costs vs linked list pointers.',
                'Build hash tables and understand collision resolution and load factors.',
                'Implement Merge Sort and Quick Sort and compare worst-case stability.',
                'Trace recursion trees cleanly and compute call-stack memory depth.',
                'Verify every solution against empty, single-element, and duplicate edge cases.',
              ],
              21600
            ),
          },
          {
            id: 'dsa-adt-foundations',
            title: 'Abstract Data Types, Stacks, Queues & Linked Lists',
            durationSec: 14400,
            videoUrl: VIDEOS.DSA_GOOGLE_8H,
            summary:
              'William Fiset Google-engineer deep dive into Abstract Data Types, doubly linked lists, monotonic stacks, ring-buffer queues, and indexed structures.',
            objectives: [
              'Choose between array-backed stacks/deques and pointer-linked structures cleanly.',
              'Use monotonic stacks for next-greater-element and histogram span problems in O(n).',
              'Detect linked-list cycles cleanly in O(1) space using Floyd fast/slow pointers.',
            ],
            keyTakeaways: [
              'Never implement a queue with JS `array.shift()` in tight BFS loops (O(n) per dequeue)—use a ring index or head pointer.',
              'Monotonic stacks pop elements that can no longer affect future answers, keeping total work O(n).',
              'Use dummy sentinel head nodes to eliminate null head edge cases in linked-list mutations.',
              'Separate the Abstract Data Type contract (Push/Pop/Peek) from its underlying memory layout.',
            ],
            conceptNotes: [
              {
                heading: 'Monotonic Decreasing Stack (Next Greater Element)',
                body: 'Each index enters and leaves the stack at most once -> guaranteed O(n) total runtime.',
                codeSnippet: `const res = Array(nums.length).fill(-1);
const stack: number[] = [];
for (let i = 0; i < nums.length; i++) {
  while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
    res[stack.pop()!] = nums[i];
  }
  stack.push(i);
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Distinguish Abstract Data Type behavior from concrete memory representations.',
                'Implement singly and doubly linked lists cleanly using dummy sentinel heads.',
                'Trace O(1) space cycle detection and middle-finding via slow/fast pointers.',
                'Use LIFO stacks for balanced brackets, DFS backtracking, and monotonic spans.',
                'Build O(1) circular ring-buffer queues without expensive array-shift copies.',
                'Compare contiguous cache-friendly arrays against pointer-heavy node structures.',
                'Understand amortized doubling and shrinking bounds on dynamic arrays.',
                'Apply the right ADT cleanly to real systems buffers and interview prompts.',
              ],
              14400
            ),
          },
        ],
      },
      {
        id: 'dsa-mod-2',
        title: 'Module 2: Trees, Tries & Priority Queues (Heaps)',
        description:
          'Master hierarchical tree invariants, O(m) prefix Tries, and O(log n) min/max binary heaps.',
        lessons: [
          {
            id: 'dsa-bst-trees',
            title: 'Binary Search Trees, Inorder Traversal & Balancing',
            durationSec: 900,
            videoUrl: VIDEOS.BST_INTRO,
            summary:
              'Understand BST ordering invariants, sorted inorder traversal, recursion over subtrees, and why self-balancing trees prevent O(n) skewed chains.',
            objectives: [
              'Validate BSTs using propagated `(min, max)` bounds rather than local parent-only checks.',
              'Trace preorder, inorder (sorted!), and postorder traversals plus BFS level-order.',
              'Understand why sorted insertions skew plain BSTs unless rebalanced (AVL / Red-Black).',
            ],
            keyTakeaways: [
              'Checking only `left.val < node.val < right.val` is a classic bug—propagate ancestor `(min, max)` bounds.',
              'Inorder traversal of any valid BST visits keys in strictly ascending sorted order.',
              'Balanced BSTs guarantee O(log n) search, insert, and predecessor/successor queries.',
              'Always analyze skewed worst-case height `O(n)` vs balanced height `O(log n)`.',
            ],
            conceptNotes: [
              {
                heading: 'Correct BST Validation with Bounds',
                body: 'Pass strict `(min, max)` constraints recursively down left and right subtrees.',
                codeSnippet: `function isValidBST(node: TreeNode | null, min = -Infinity, max = Infinity): boolean {
  if (!node) return true;
  if (node.val <= min || node.val >= max) return false;
  return isValidBST(node.left, min, node.val) && isValidBST(node.right, node.val, max);
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Define the global Binary Search Tree ordering invariant across entire subtrees.',
                'Spot the classic validation bug that checks only immediate left and right children.',
                'Propagate strict min/max bounds down recursive calls for O(n) verification.',
                'Trace inorder traversal outputting BST keys in sorted ascending order.',
                'Handle the 3 cases of BST deletion cleanly (leaf, 1 child, inorder successor).',
                'Watch sorted sequential inserts degenerate an unbalanced BST into a linked list.',
                'Understand how AVL rotations and Red-Black trees preserve O(log n) height.',
                'Apply Lowest Common Ancestor and range queries smoothly on BSTs.',
              ],
              900
            ),
          },
          {
            id: 'dsa-prefix-tries',
            title: 'Prefix Tries for Autocomplete & Dictionary Lookup',
            durationSec: 900,
            videoUrl: VIDEOS.TRIE_IMPL,
            summary:
              'Implement compact Prefix Tries (`insert`, `search`, `startsWith`) in O(L) word-length time regardless of dictionary size.',
            objectives: [
              'Distinguish `isEndOfWord` terminal flags from shared prefix nodes.',
              'Implement `insert`, exact `search`, and `startsWith` prefix checks in O(word.length).',
              'Apply Tries to autocomplete search bars, spell checkers, and IP CIDR routing.',
            ],
            keyTakeaways: [
              'Trie lookup time depends solely on query word length `O(L)`, independent of total dictionary size `N`.',
              'Shared prefixes compress thousands of common roots cleanly without duplicating characters.',
              'Always mark `isEndOfWord = true` explicitly so `"app"` and `"apple"` remain distinct.',
              'Prune empty branches cleanly during deletion to avoid stale memory growth.',
            ],
            conceptNotes: [
              {
                heading: 'Prefix Trie Node & Insert',
                body: 'Store character transitions in a `Map` and track exact word endings with `isEnd`.',
                codeSnippet: `class TrieNode {
  children = new Map<string, TrieNode>();
  isEnd = false;
}
function insert(root: TrieNode, word: string) {
  let curr = root;
  for (const ch of word) {
    if (!curr.children.has(ch)) curr.children.set(ch, new TrieNode());
    curr = curr.children.get(ch)!;
  }
  curr.isEnd = true;
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'See why hash sets fail fast prefix queries like startsWith("alg").',
                'Design Trie nodes holding character child pointers and an isEndOfWord flag.',
                'Trace O(L) insertion walking character by character from root to leaf.',
                'Contrast exact search (requires isEnd) vs prefix matching (path exists).',
                'Rank top autocomplete suggestions cleanly by caching scores on Trie nodes.',
                'Extend Tries into wildcard search and DFS grid word-search pruning.',
                'Compare Map-backed nodes vs fixed 26-slot alphabet arrays on memory.',
                'See compressed Radix Tries powering production HTTP routers.',
              ],
              900
            ),
          },
          {
            id: 'dsa-heaps-pq',
            title: 'Binary Heaps & Priority Queue Scheduling',
            durationSec: 900,
            videoUrl: VIDEOS.PQ_HEAP,
            summary:
              'Master complete binary heaps packed in contiguous arrays: `siftUp`, `siftDown`, O(n) heapify, and Top-K streaming selection.',
            objectives: [
              'Compute parent `(i - 1) >> 1` and child `2i + 1`, `2i + 2` indices in flat arrays.',
              'Solve Top-K Largest items in O(n log K) using a bounded size-K Min-Heap.',
              'Understand why bottom-up heapify builds a valid heap in O(n) rather than O(n log n).',
            ],
            keyTakeaways: [
              'Maintain a Min-Heap of size `K` to find the Top-K largest items in a stream—pop whenever size > K.',
              'Heaps enforce only parent <= children, NOT full sorted array order.',
              '`siftUp` runs on push in O(log n); `siftDown` restores invariants after popping root in O(log n).',
              'Use two balanced heaps (Max-Heap + Min-Heap) to query streaming medians in O(log n).',
            ],
            conceptNotes: [
              {
                heading: 'Array-Backed Heap Index Formulas',
                body: 'No node pointers needed—store complete binary trees tightly in contiguous arrays.',
                codeSnippet: `const parent = (i: number) => Math.floor((i - 1) / 2);
const left   = (i: number) => 2 * i + 1;
const right  = (i: number) => 2 * i + 2;`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand Priority Queue semantics where highest-priority items always dequeue first.',
                'Represent complete binary trees in flat arrays with zero object-pointer overhead.',
                'Trace siftUp insertions restoring min-heap or max-heap order in O(log n).',
                'Trace root removal by swapping the last element to index 0 and running siftDown.',
                'Prove why bottom-up Floyd heapify converts an unsorted array in linear O(n) time.',
                'Solve Top-K frequent or largest items efficiently using a size-K Min-Heap.',
                'Maintain streaming medians cleanly with dual Max-Heap / Min-Heap halves.',
                'Power Dijkstra shortest paths and OS task schedulers with priority queues.',
              ],
              900
            ),
          },
        ],
      },
      {
        id: 'dsa-mod-3',
        title: 'Module 3: Graph Traversals, DAGs & Shortest Paths',
        description:
          'Explore BFS/DFS graph patterns, Kahn topological sorting, Union-Find connectivity, and Dijkstra shortest paths.',
        lessons: [
          {
            id: 'dsa-bfs-dfs',
            title: 'Graph Traversals — Breadth-First & Depth-First Search',
            durationSec: 1080,
            videoUrl: VIDEOS.BFS_DFS,
            summary:
              'Master graph adjacency lists, BFS level-by-level shortest hops, DFS cycle detection, and 2D matrix flood-fill.',
            objectives: [
              'Mark nodes visited AT ENQUEUE time inside BFS so duplicate nodes never flood the queue.',
              'Distinguish BFS (shortest unweighted path) from DFS (connectivity, cycles, backtracking).',
              'Traverse 2D grids cleanly using 4-directional offset arrays.',
            ],
            keyTakeaways: [
              'Mark BFS nodes `visited` when pushing into the queue—marking only on pop causes exponential duplicates.',
              'BFS finds shortest paths on unweighted graphs because it expands strictly by hop distance.',
              'Adjacency lists take O(V + E) space, vastly beating O(V²) matrices on sparse graphs.',
              'Use 3-color DFS states (Unvisited, Visiting, Visited) to detect cycles cleanly in directed graphs.',
            ],
            conceptNotes: [
              {
                heading: 'Duplicate-Free BFS Traversal',
                body: 'Add neighbors to `visited` immediately before pushing onto the BFS queue.',
                codeSnippet: `const visited = new Set([start]);
const queue = [start];
for (let head = 0; head < queue.length; head++) {
  const node = queue[head];
  for (const next of adj.get(node) ?? []) {
    if (!visited.has(next)) {
      visited.add(next);
      queue.push(next);
    }
  }
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Represent directed and undirected graphs cleanly using adjacency lists.',
                'Compare BFS queue traversal against DFS call-stack/explicit-stack exploration.',
                'See why marking visited at enqueue time avoids catastrophic BFS queue blowup.',
                'Compute shortest unweighted step distances level by level with BFS.',
                'Solve connected-component island counting on 2D matrices cleanly.',
                'Detect cycles in undirected graphs vs directed graphs using 3-state DFS.',
                'Solve multi-source BFS spreading problems starting from all sources simultaneously.',
                'Analyze exact O(V + E) time and space bounds for sparse and dense graphs.',
              ],
              1080
            ),
          },
          {
            id: 'dsa-topo-sort',
            title: 'DAG Topological Ordering & Dependency Scheduling',
            durationSec: 900,
            videoUrl: VIDEOS.DAG_TOPO,
            summary:
              'Compute valid prerequisite orderings on Directed Acyclic Graphs using Kahn in-degree BFS and detect circular build/course dependencies.',
            objectives: [
              'Build in-degree tables and enqueue zero-prerequisite nodes using Kahn algorithm.',
              'Detect circular cycles automatically whenever output count < total vertices `V`.',
              'Compute earliest completion critical paths across weighted DAGs.',
            ],
            keyTakeaways: [
              'A topological sort exists if and only if the directed graph has zero cycles (is a DAG).',
              'Kahn algorithm runs in O(V + E) and detects cycles naturally when processedCount < V.',
              'Powers package managers (`npm`), build pipelines (`Bazel`), and course prerequisites.',
              'Longest/shortest paths on weighted DAGs solve cleanly in O(V + E) via topological relaxation.',
            ],
            conceptNotes: [
              {
                heading: 'Kahn Cycle-Safe Topological Sort',
                body: 'Process nodes with `indegree === 0`; if `order.length !== numNodes`, a cycle exists.',
                codeSnippet: `while (q.length) {
  const u = q.shift()!;
  order.push(u);
  for (const v of adj[u]) {
    if (--indegree[v] === 0) q.push(v);
  }
}
if (order.length !== numNodes) throw new Error('Dependency cycle detected');`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Model prerequisite chains such as course modules and build targets as directed edges.',
                'Verify why cycles make valid topological schedules mathematically impossible.',
                'Compute per-vertex in-degrees from incoming dependency edges.',
                'Seed Kahn queue with zero-prerequisite tasks ready to start immediately.',
                'Decrement neighbor in-degrees as tasks finish and enqueue newly unlocked tasks.',
                'Detect circular dependency cycles whenever fewer than V nodes finish.',
                'Contrast Kahn BFS against postorder-reversed DFS topological sorting.',
                'Compute DAG longest critical paths in linear O(V + E) time.',
              ],
              900
            ),
          },
          {
            id: 'dsa-dijkstra-uf',
            title: 'Dijkstra Shortest Path & Union-Find Components',
            durationSec: 960,
            videoUrl: VIDEOS.DIJKSTRA,
            summary:
              'Master non-negative weighted shortest paths with Dijkstra min-heaps alongside near-O(1) Union-Find disjoint set connectivity.',
            objectives: [
              'Implement lazy-deletion Min-Heap Dijkstra in `O((V + E) log V)` for non-negative weights.',
              'Explain why Dijkstra fails on negative edge weights (use Bellman-Ford instead).',
              'Unify dynamic connected components in `O(α(n))` using Union-Find path compression and union by rank.',
            ],
            keyTakeaways: [
              'Skip stale heap entries immediately with `if (d > dist[u]) continue;`—no decrease-key needed.',
              'Dijkstra assumes edge weights >= 0 so popped nodes are permanently finalized.',
              'Pair Union-Find path compression with union by rank/size for practically O(1) operations.',
              'Kruskal Minimum Spanning Tree combines sorted edges directly with Union-Find cycle checks.',
            ],
            conceptNotes: [
              {
                heading: 'Lazy-Pop Stale Guard in Dijkstra',
                body: 'Ignore outdated distances popped from the min-heap cleanly in O(1).',
                codeSnippet: `while (!pq.isEmpty()) {
  const [d, u] = pq.pop();
  if (d > dist[u]) continue; // Skip stale entry
  for (const [v, w] of adj[u]) {
    if (d + w < dist[v]) {
      dist[v] = d + w;
      pq.push([dist[v], v]);
    }
  }
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'See why unweighted BFS breaks when road or network edges carry unequal weights.',
                'Relax edge distances greedily from the closest unvisited node using a Min-Heap.',
                'Skip stale duplicate heap tuples cleanly via the d > dist[u] check.',
                'Understand why negative weights break Dijkstra greedy finalization assumptions.',
                'Introduce Disjoint Set Union (Union-Find) for dynamic network connectivity.',
                'Compress parent pointers recursively during find(x) for near-constant lookups.',
                'Detect undirected graph cycles dynamically whenever union(u, v) shares the same root.',
                'Combine edge sorting with Union-Find to construct Minimum Spanning Trees.',
              ],
              960
            ),
          },
        ],
      },
      {
        id: 'dsa-mod-4',
        title: 'Module 4: Dynamic Programming & Optimization',
        description:
          'Break overlapping subproblems into clean memoized and bottom-up tabulated Dynamic Programming solutions.',
        lessons: [
          {
            id: 'dsa-dp-masterclass',
            title: 'Dynamic Programming — Memoization, Tabulation & Transitions',
            durationSec: 7200,
            videoUrl: VIDEOS.DP_ANIMATED,
            summary:
              'Full animated Dynamic Programming course teaching state identification, recurrence relations, top-down memoization, bottom-up DP tables, and space optimization.',
            objectives: [
              'Identify optimal substructure and overlapping subproblems cleanly in optimization prompts.',
              'Write top-down recursive memoization first, then convert cleanly to bottom-up tabulation.',
              'Compress 2D DP tables down to 1D rolling arrays when rows depend only on the previous row.',
            ],
            keyTakeaways: [
              'Every DP solution rests on three steps: define state `dp[i]`, write recurrence transition, set base cases.',
              'Memoization caches overlapping recursive subcalls without changing natural top-down thinking.',
              'Bottom-up tabulation eliminates recursion call-stack limits and improves CPU cache locality.',
              'Loop capacity backward in 0/1 Knapsack 1D arrays (`for w = C down to weight`) so items are not reused twice.',
            ],
            conceptNotes: [
              {
                heading: '0/1 Knapsack 1D Space-Optimized Tabulation',
                body: 'Iterate capacity backward so each item contributes at most once per subproblem.',
                codeSnippet: `const dp = Array(capacity + 1).fill(0);
for (let i = 0; i < weights.length; i++) {
  for (let w = capacity; w >= weights[i]; w--) {
    dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
  }
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Recognize when greedy choices fail and overlapping subproblems call for Dynamic Programming.',
                'Derive state definitions and recurrence transitions visually using DAG subproblem trees.',
                'Eliminate exponential duplicate recursion smoothly with top-down memoization caches.',
                'Invert top-down recurrences into clean bottom-up iterative DP arrays.',
                'Solve 1D sequences: House Robber, Coin Change, and Longest Increasing Subsequence.',
                'Master 2D grid and string DP: Unique Paths, Edit Distance, and Longest Common Subsequence.',
                'Distinguish 0/1 Knapsack backward loops from Unbounded Knapsack forward loops.',
                'Compress space complexity from O(N*M) down to O(M) with rolling rows.',
              ],
              7200
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-dsa-mastery',
        title: 'Algorithms & Data Structures Mastery Quiz',
        description:
          'Test your mastery across sliding windows, BST invariants, Tries, Heaps, BFS/DFS, Kahn Topological Sort, Dijkstra, and Dynamic Programming.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-dsa-1',
            type: 'multiple-choice',
            prompt: 'Why must BFS mark neighboring nodes as `visited` AT ENQUEUE time rather than when dequeued?',
            options: [
              { id: 'a', text: 'So shared neighbors reachable from multiple parents are not pushed onto the queue repeatedly' },
              { id: 'b', text: 'Because queues only accept negative numbers' },
              { id: 'c', text: 'To turn BFS into a depth-first search' },
              { id: 'd', text: 'Because `Set` requires sorted input' },
            ],
            correctOptionId: 'a',
            explanation:
              'Marking visited upon enqueue guarantees each vertex enters the BFS queue at most once.',
          },
          {
            id: 'q-dsa-2',
            type: 'multi-select',
            prompt: 'Which statements about trees, heaps, and graphs are true? (Select all that apply)',
            options: [
              { id: 'a', text: 'Maintaining a size-K Min-Heap finds the Top-K largest elements in O(n log K)' },
              { id: 'b', text: 'A directed graph has a valid topological order if and only if it is acyclic (a DAG)' },
              { id: 'c', text: 'Validating a BST requires propagating `(min, max)` bounds down from ancestors' },
              { id: 'd', text: 'Dijkstra handles negative-weight cycles accurately without modification' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Size-K Min-Heaps, DAG topological constraints, and ancestral BST bounds hold; Dijkstra fails on negative edges.',
          },
          {
            id: 'q-dsa-3',
            type: 'drag-to-order',
            prompt: 'Order the steps of Kahn Topological Sort algorithm from start to cycle check:',
            items: [
              { id: 'dsa-3', text: 'Verify processedCount === V (otherwise a dependency cycle exists)' },
              { id: 'dsa-1', text: 'Compute vertex in-degrees and enqueue all nodes with indegree === 0' },
              { id: 'dsa-2', text: 'Pop node, append to order, and decrement neighbor in-degrees (enqueue at 0)' },
            ],
            correctOrder: ['dsa-1', 'dsa-2', 'dsa-3'],
            explanation:
              'Seed 0-indegree tasks, peel dependencies iteratively, and check total processed count against V.',
          },
          {
            id: 'q-dsa-4',
            type: 'multiple-choice',
            prompt: 'What is the time complexity of looking up a word of length `L` inside a Prefix Trie holding `N` total words?',
            options: [
              { id: 'a', text: 'O(L) — depends solely on word length, independent of dictionary size N' },
              { id: 'b', text: 'O(N * L) — scans every word in the dictionary' },
              { id: 'c', text: 'O(N²)' },
              { id: 'd', text: 'O(log N) only if `N` is even' },
            ],
            correctOptionId: 'a',
            explanation:
              'Trie lookup follows at most one edge per character in the query string.',
          },
          {
            id: 'q-dsa-5',
            type: 'multiple-choice',
            prompt: 'In 1D space-optimized 0/1 Knapsack DP, why must the inner capacity loop iterate BACKWARD from `C` down to `weight[i]`?',
            options: [
              { id: 'a', text: 'So each item is considered at most once per row instead of being reused multiple times' },
              { id: 'b', text: 'Because JavaScript arrays forbid forward `for` loops' },
              { id: 'c', text: 'To multiply space complexity by N' },
              { id: 'd', text: 'To sort weights alphabetically' },
            ],
            correctOptionId: 'a',
            explanation:
              'Backward iteration reads `dp[w - weight]` from the previous item row before overwriting it.',
          },
        ],
      },
    ],
  },

  // 10. UI/UX DESIGNER & DESIGN ENGINEER
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer & Design Engineer',
    subtitle:
      'Complete UI/UX roadmap: Figma Wireframing & Auto Layout, Typography & Color Tokens, CSS Grid & Container Queries, and WCAG AA Accessibility.',
    description:
      'Bridge visual product design and crisp production frontend implementation. This four-module UI/UX Designer & Design Engineer roadmap takes you from Figma frames, components, and prototyping through typographic scales and color systems, responsive Grid and Container Query layouts, and WCAG 2.1 AA inclusive accessibility.',
    category: 'UI/UX',
    level: 'Beginner',
    rating: 4.9,
    enrolledCount: 37400,
    durationMinutes: 1310,
    updatedAt: '2026-10-17',
    coverGradient: 'from-rose-950 via-slate-900 to-orange-950',
    coverAccent: '#FB7185',
    coverMotif: 'typographic-planes',
    instructor: {
      name: 'Soren Lindqvist',
      role: 'Design Systems Director',
      company: 'Nordic Studio',
      bio: 'Led cross-functional design engineering teams building accessible component libraries, editorial typography, and Figma-to-code systems.',
      initials: 'SL',
      coursesCount: 3,
      studentsCount: 47900,
    },
    modules: [
      {
        id: 'ux-mod-1',
        title: 'Module 1: UI/UX Foundations & Figma Systems',
        description:
          'Master user flows, wireframing, Figma Auto Layout, reusable variants, and interactive prototyping.',
        lessons: [
          {
            id: 'ux-figma-foundations',
            title: 'Figma Interface, Frames, Constraints & Auto Layout',
            durationSec: 2400,
            videoUrl: VIDEOS.FIGMA_KEVIN,
            summary:
              'Focused design-engineering guide to Figma frames, spacing grids, Auto Layout alignment, and responsive constraints.',
            objectives: [
              'Structure responsive Figma screens with Auto Layout frames that mirror CSS Flexbox cleanly.',
              'Define shared color, text, and spacing styles for rapid visual consistency.',
              'Export crisp vector assets and exact spacing measurements for developers.',
            ],
            keyTakeaways: [
              'Frames act like HTML containers—use Auto Layout instead of manual pixel positioning.',
              'Map Figma Hug/Fill/Fixed sizing directly to CSS `fit-content`, `flex: 1`, and fixed tokens.',
              'Establish an 8px spacing scale (4, 8, 12, 16, 24, 32, 48) across every component.',
              'Name design tokens by semantic intent (`surface-card`, `text-muted`) rather than raw hex names.',
            ],
            conceptNotes: [
              {
                heading: 'Design-to-CSS Spacing Scale',
                body: 'Align Figma Auto Layout gaps directly to a consistent 4px/8px CSS variable scale.',
                codeSnippet: `:root {
  --space-2: 0.5rem;   /* 8px */
  --space-4: 1rem;     /* 16px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Set up a clean Figma workspace oriented around responsive UI frames.',
                'Distinguish Frames from Groups when building adaptive page layouts.',
                'Apply constraints so headers and cards stretch cleanly across viewport widths.',
                'Nest Auto Layout frames with consistent gap and padding tokens.',
                'Align Hug Contents and Fill Container rules directly to CSS Flexbox mental models.',
                'Build reusable Button and Card components with clean variant properties.',
                'Inspect spacing, typography specs, and contrast cleanly in Dev Mode.',
                'Hand off pixel-clear responsive layouts cleanly to engineering teams.',
              ],
              2400
            ),
          },
          {
            id: 'ux-web-design-figma',
            title: 'End-to-End Web Design Systems in Figma',
            durationSec: 5400,
            videoUrl: VIDEOS.FIGMA_WEB,
            summary:
              'Full web UI design course taking a product from discovery wireframes and visual hierarchy to responsive desktop and mobile mockups in Figma.',
            objectives: [
              'De-risk navigation and clarity with low-fidelity user-flow wireframes before visual polish.',
              'Design cohesive component libraries covering hover, active, empty, loading, and error states.',
              'Adapt multi-column desktop interfaces cleanly down to single-column mobile screens.',
            ],
            keyTakeaways: [
              'Always design empty, loading, and error states alongside the ideal happy path.',
              'Whitespace is an active structural grouping tool—not wasted screen real estate.',
              'Limit primary focal accent colors (10% budget) so primary CTAs stand out effortlessly.',
              'Keep primary navigation labels crisp, plain-language, and scannable on one line.',
            ],
            conceptNotes: [
              {
                heading: 'The 60-30-10 Visual Hierarchy Rule',
                body: 'Balance calm backgrounds, structured cards, and high-intent primary CTA accents.',
                codeSnippet: `/* 60% Calm canvas: bg-slate-50 (#F8FAFC)
   30% Crisp cards & hairline borders: bg-white + border-slate-200
   10% Focal action accents: bg-slate-900 / text-sky-700 */`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Define user goals, information architecture, and step-by-step navigation flows.',
                'Sketch rapid low-fidelity wireframes to validate hierarchy without color distractions.',
                'Establish a restrained 60-30-10 color palette with accessible contrast pairs.',
                'Design crisp card components with clear scannable titles, metadata, and actions.',
                'Create realistic empty states, skeleton loaders, and inline validation alerts.',
                'Scale desktop 12-column page designs smoothly to 375px mobile layouts.',
                'Prototype clickable screen transitions to test flows with real users.',
                'Package a clean component library ready for production implementation.',
              ],
              5400
            ),
          },
          {
            id: 'ux-ui-design-course',
            title: 'Product UI Design, Hierarchy & Interactive Prototyping',
            durationSec: 7200,
            videoUrl: VIDEOS.FIGMA_UI,
            summary:
              'Comprehensive UI/UX design course exploring Gestalt grouping principles, mobile ergonomics, microcopy clarity, and interactive Figma prototypes.',
            objectives: [
              'Apply Gestalt proximity, similarity, and visual containment to reduce cognitive load.',
              'Write clear, plain-language button labels and step hints that never confuse first-time visitors.',
              'Run quick 5-minute usability walkthroughs to catch confusing flows early.',
            ],
            keyTakeaways: [
              'Proximity beats heavy boxes—tightly group related labels/inputs and separate unrelated sections.',
              'Prefer plain action verbs ("Watch First Lesson", "Save Note") over vague jargon.',
              'Eliminate redundant chrome, fake status pills, and competing primary buttons per view.',
              'Test clickable prototypes with fresh eyes to spot navigation dead ends immediately.',
            ],
            conceptNotes: [
              {
                heading: 'One Clear Primary CTA Hierarchy',
                body: 'Pair one high-contrast primary action with subtle bordered secondary controls.',
                codeSnippet: `<div className="flex items-center gap-3">
  <button className="bg-slate-900 text-white px-4 py-2 rounded-lg">Start Lesson</button>
  <button className="border border-slate-200 text-slate-700 px-4 py-2 rounded-lg">View Notes</button>
</div>`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Apply Gestalt proximity and visual containment to organize complex screens cleanly.',
                'Distinguish primary, secondary, and destructive action styling consistently.',
                'Improve first-time user clarity using clear step breadcrumbs and plain microcopy.',
                'Design ergonomic mobile tap targets (>= 44px) with comfortable thumb reach.',
                'Avoid visual badge/pill clutter by rendering metadata cleanly inline.',
                'Prototype interactive tabs, accordions, and modal dialogs in Figma.',
                'Observe where real users hesitate during lightweight usability tests.',
                'Refine spacing, contrast, and label clarity iteratively.',
              ],
              7200
            ),
          },
        ],
      },
      {
        id: 'ux-mod-2',
        title: 'Module 2: Typography, Color & Visual Systems',
        description:
          'Craft readable editorial type scales, tabular numerals, fluid `clamp()` sizing, and cohesive CSS design tokens.',
        lessons: [
          {
            id: 'ux-fluid-typography',
            title: 'Fluid Typography with CSS `clamp()` & Tabular Numerals',
            durationSec: 960,
            videoUrl: VIDEOS.FLUID_TYPO,
            summary:
              'Master fluid viewport-responsive type scaling (`clamp`), optimal reading line measure (`60–68ch`), and `tabular-nums` alignment for live metrics.',
            objectives: [
              'Compute fluid CSS `clamp(min, preferred, max)` headings that respect user browser zoom.',
              'Apply `font-variant-numeric: tabular-nums` on timers, ratings, and scoreboards.',
              'Constrain long-form study guides and descriptions to `60–68ch` for comfortable reading.',
            ],
            keyTakeaways: [
              'Always mix `rem` into the preferred `clamp()` expression (e.g. `1rem + 2vw`) so browser zoom works!',
              'Pure `vw` font sizes break WCAG zoom accessibility—never set `font-size: 4vw` alone.',
              '`tabular-nums` eliminates horizontal width jitter in live countdowns and scrubbers.',
              'Set generous `1.5–1.65` line-height for body text and tight `-0.02em` tracking on display headings.',
            ],
            conceptNotes: [
              {
                heading: 'Zoom-Safe Fluid Heading & Tabular Numbers',
                body: 'Combine `rem` + `vw` inside `clamp()` and enforce uniform digit cells for live counters.',
                codeSnippet: `h1 {
  font-size: clamp(1.75rem, 1.1rem + 2.2vw, 2.75rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
}
.timer {
  font-variant-numeric: tabular-nums;
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Understand why rigid media-query step jumps feel jarring between mobile and desktop.',
                'Write fluid CSS clamp(min, preferred, max) rules for smooth headline scaling.',
                'Verify WCAG zoom compatibility by combining rem with vw in the middle expression.',
                'Keep body paragraphs readable with 16px+ base sizing and 65ch line measures.',
                'Eliminate jittering clocks and counters using font-variant-numeric: tabular-nums.',
                'Pair expressive display headings with neutral readable UI sans-serif body fonts.',
                'Balance vertical rhythm using consistent line-height multiples.',
                'Test fluid type scaling from 320px phones up to 1440px monitors.',
              ],
              960
            ),
          },
          {
            id: 'ux-css-architecture',
            title: 'Design Tokens & Modern CSS Layout Foundations',
            durationSec: 10800,
            videoUrl: VIDEOS.CSS_FULL,
            summary:
              'Translate Figma design systems into resilient Tailwind / CSS custom-property tokens covering surfaces, hairline borders, shadows, and interactive states.',
            objectives: [
              'Organize color, radius, and surface elevation tokens for predictable light/dark contrast.',
              'Use subtle 1px hairline borders over heavy blurry drop-shadows for crisp engineering UI.',
              'Ensure concentric border-radius curves (`r_inner = r_outer - padding`) on nested cards.',
            ],
            keyTakeaways: [
              'Concentric border radii (`16px` outer - `8px` padding = `8px` inner) look noticeably cleaner.',
              'Crisp 1px borders (`border-slate-200`) communicate containment more cleanly than muddy shadows.',
              'Keep all buttons in horizontal toolbars on a single line (`whitespace-nowrap shrink-0`).',
              'Use subtle hover backgrounds and clean focus rings on every interactive surface.',
            ],
            conceptNotes: [
              {
                heading: 'Concentric Card Geometry',
                body: 'Calculate inner element radius directly from outer radius minus padding.',
                codeSnippet: `.outer-card { border-radius: 16px; padding: 8px; }
.inner-banner { border-radius: 8px; /* 16px - 8px = 8px */ }`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Translate Figma color and spacing variables cleanly into CSS tokens.',
                'Design crisp card surfaces using subtle 1px hairline borders instead of heavy shadows.',
                'Apply concentric border-radius math across nested media frames and panels.',
                'Ensure toolbar links and buttons never wrap awkwardly onto two lines.',
                'Style consistent hover, active, selected, and disabled interactive states.',
                'Build sticky sidebars and clean scrollable panels without layout overflow.',
                'Respect prefers-reduced-motion on animated drawers and tab switches.',
                'Verify visual polish across desktop, tablet, and mobile breakpoints.',
              ],
              10800
            ),
          },
        ],
      },
      {
        id: 'ux-mod-3',
        title: 'Module 3: Responsive Grids & Container-Driven Components',
        description:
          'Architect adaptable multi-column Grid pages and context-independent Container Query widgets.',
        lessons: [
          {
            id: 'ux-grid-systems',
            title: 'Modular CSS Grid Tracks & Spatial Balance',
            durationSec: 1200,
            videoUrl: VIDEOS.CSS_GRID,
            summary:
              'Design flexible 12-column editorial grids, asymmetric workspace split layouts, and self-wrapping responsive card catalogs.',
            objectives: [
              'Build adaptive 1/2/3-column catalog grids without overflowing narrow screens.',
              'Create asymmetric 8-col main + 4-col sticky sidebar course & lesson workspaces cleanly.',
              'Use `grid-template-rows` and `subgrid` principles to align card footers horizontally.',
            ],
            keyTakeaways: [
              'Keep `flex-1` / `mt-auto` on card footers so CTA buttons align cleanly across grid rows.',
              'Pair `minmax(0, 1fr)` on grid tracks so wide `<pre>` code blocks never stretch column widths.',
              'Use sticky `lg:top-24` sidebars cleanly while letting mobile stack vertically in reading order.',
              'Test both narrow 320px phones and ultra-wide 1440px monitors for balanced whitespace.',
            ],
            conceptNotes: [
              {
                heading: 'Safe Asymmetric Course Workspace Grid',
                body: 'Use `minmax(0, 1fr)` or `min-w-0` so code blocks inside main columns never blow out sidebars.',
                codeSnippet: `.workspace {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 2rem;
  align-items: start;
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'See why 2D CSS Grid outperforms nested float and Flexbox row hacks.',
                'Create 12-column asymmetric workspace grids for lessons and sticky sidebars.',
                'Prevent long preformatted code snippets from expanding grid columns with minmax(0, 1fr).',
                'Align card CTA footers horizontally across mixed-length descriptions.',
                'Collapse multi-column desktop workspaces cleanly into single-column mobile order.',
                'Combine CSS Grid gaps with responsive padding across breakpoints.',
                'Test zero horizontal scrollbar integrity at 320px, 768px, and 1280px.',
                'Ship structured, balanced editorial web interfaces.',
              ],
              1200
            ),
          },
          {
            id: 'ux-container-queries',
            title: 'Component-Scoped Design with Container Queries',
            durationSec: 1080,
            videoUrl: VIDEOS.CONTAINER_Q,
            summary:
              'Engineer portable UI components that automatically adjust internal density and layout based on their parent container width.',
            objectives: [
              'Set `container-type: inline-size` on component wrappers cleanly.',
              'Switch compact sidebar cards vs wide catalog cards using `@container (min-width: ...)` rules.',
              'Combine container queries with fluid `cqi` spacing cleanly.',
            ],
            keyTakeaways: [
              'Design-system components stay clean everywhere—catalog grids, dashboards, or narrow drawers.',
              'Test container query breakpoints at real sidebar widths (~300px) and main column widths (~700px).',
              'Use inline-size containment rather than size containment so height still grows with text naturally.',
              'Always verify readable line lengths inside wide horizontal card variants.',
            ],
            conceptNotes: [
              {
                heading: 'Inline-Size Container Wrapper',
                body: 'Use `inline-size` containment so height adapts freely to localized text wrapping.',
                codeSnippet: `.course-tile-wrap { container-type: inline-size; }
@container (min-width: 520px) {
  .course-tile { flex-direction: row; align-items: center; }
}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Identify why viewport media queries break portable design system widgets.',
                'Enable inline-size container containment safely without collapsing height.',
                'Write clean @container min-width rules for horizontal card expansions.',
                'Scale internal padding and headings proportionally using container query units.',
                'Nest components flexibly inside 3-column catalogs and narrow sidebars.',
                'Maintain accessible 44px button targets across both compact and expanded modes.',
                'Verify fallback behavior on legacy browser baselines.',
                'Build truly modular component libraries ready for any screen slot.',
              ],
              1080
            ),
          },
        ],
      },
      {
        id: 'ux-mod-4',
        title: 'Module 4: Accessibility (WCAG AA) & Inclusive Engineering',
        description:
          'Ensure every product meets WCAG 2.1 AA contrast, dual-coded status, keyboard focus, and screen-reader usability.',
        lessons: [
          {
            id: 'ux-wcag-a11y',
            title: 'Complete Web Accessibility — Contrast, Focus & Screen Readers',
            durationSec: 5400,
            videoUrl: VIDEOS.WCAG_A11Y,
            summary:
              'Comprehensive accessibility engineering course covering color contrast, semantic ARIA states, focus management, keyboard navigation, and screen-reader testing.',
            objectives: [
              'Achieve >= 4.5:1 contrast for normal text and >= 3:1 for large text and active UI borders.',
              'Build keyboard-accessible tabs, accordions, skip links, and live announcement regions.',
              'Dual-code every success/warning/error indicator with icon + explicit text label.',
            ],
            keyTakeaways: [
              'Color alone must NEVER carry meaning—pair green/amber/red states with icons and text.',
              'Preserve crisp `:focus-visible` outlines (`outline: 2px solid ...`) on every interactive element.',
              'Maintain >= 44×44px touch targets on mobile buttons, toggles, and filter controls.',
              'Verify every primary flow works 100% by keyboard alone without touching a mouse.',
            ],
            conceptNotes: [
              {
                heading: 'Dual-Coded Accessible Status Indicator',
                body: 'Pair color with explicit icon + text so color-blind users and screen readers interpret states unambiguously.',
                codeSnippet: `<span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
  <span>Passed (80%)</span>
</span>`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Audit real web apps from the perspective of keyboard, low-vision, and screen-reader users.',
                'Verify WCAG AA text and UI component contrast ratios systematically.',
                'Eliminate color-only status dots by pairing semantic icons and clear text.',
                'Keep crisp :focus-visible keyboard indicators visible across light and dark surfaces.',
                'Implement WAI-ARIA tablists, accordions, and polite aria-live status announcements.',
                'Size interactive buttons and checkboxes to comfortable 44px hit areas.',
                'Support reduced-motion preferences so vestibular motion triggers never cause discomfort.',
                'Bake accessibility checks directly into design handoff and engineering code reviews.',
              ],
              5400
            ),
          },
          {
            id: 'ux-wcag-pour',
            title: 'The 4 WCAG POUR Principles & Keyboard Ergonomics',
            durationSec: 900,
            videoUrl: VIDEOS.WCAG_POUR,
            summary:
              'Apply Perceivable, Operable, Understandable, and Robust (POUR) principles as a crisp audit framework for every UI feature.',
            objectives: [
              'Evaluate any interface rapidly across Perceivable, Operable, Understandable, and Robust pillars.',
              'Provide clear inline form error messages linked via `aria-describedby`.',
              'Guarantee robust semantic markup across assistive technologies.',
            ],
            keyTakeaways: [
              'Perceivable: captions on videos, alt text on images, strong contrast ratios.',
              'Operable: full keyboard reachability, visible focus, no keyboard traps, comfortable targets.',
              'Understandable: plain-language labels, predictable navigation, helpful validation recovery.',
              'Robust: valid native HTML semantics and properly paired ARIA state attributes.',
            ],
            conceptNotes: [
              {
                heading: 'Accessible Inline Validation Pattern',
                body: 'Connect field validation errors programmatically with `aria-invalid` and `aria-describedby`.',
                codeSnippet: `<input
  id="learner-email"
  aria-invalid={Boolean(error)}
  aria-describedby={error ? 'email-error' : undefined}
/>
{error && <p id="email-error" role="alert" className="text-xs text-rose-700">{error}</p>}`,
              },
            ],
            transcript: makeChapterTranscript(
              [
                'Break down WCAG into its four memorable pillars: Perceivable, Operable, Understandable, Robust.',
                'Check Perceivable criteria: transcripts, captions, contrast, and text resizing.',
                'Verify Operable criteria: full Tab navigation, skip links, and zero keyboard traps.',
                'Improve Understandable criteria with consistent step breadcrumbs and clear error recovery.',
                'Validate Robust markup so screen readers parse controls reliably across browsers.',
                'Link form validation messages directly to inputs via aria-describedby.',
                'Avoid time-limited surprises without clear pause or extension controls.',
                'Adopt POUR checklists as a lightweight habit on every design and PR.',
              ],
              900
            ),
          },
        ],
      },
    ],
    quizzes: [
      {
        id: 'quiz-uiux-designer',
        title: 'UI/UX Designer & Design Engineer Quiz',
        description:
          'Verify Figma Auto Layout, fluid typography, tabular numerals, WCAG AA accessibility, grid geometry, and motion.',
        timeLimitSec: 240,
        passingScorePercent: 70,
        questions: [
          {
            id: 'q-ux-1',
            type: 'multiple-choice',
            prompt:
              'Why should live quiz timers, counters, and metrics use `font-variant-numeric: tabular-nums`?',
            options: [
              { id: 'a', text: 'Every digit 0–9 shares uniform horizontal width so updating values do not jitter sideways' },
              { id: 'b', text: 'It increases contrast ratio automatically to 7:1' },
              { id: 'c', text: 'It forces headings to uppercase' },
              { id: 'd', text: 'It disables custom web fonts' },
            ],
            correctOptionId: 'a',
            explanation:
              'Uniform character width stops numbers and neighboring labels from shifting horizontally each tick.',
          },
          {
            id: 'q-ux-2',
            type: 'multi-select',
            prompt: 'Which rules uphold inclusive WCAG AA UI/UX engineering? (Select all that apply)',
            options: [
              { id: 'a', text: 'Pairing semantic red/green states with explicit icons and text labels' },
              { id: 'b', text: 'Preserving crisp `:focus-visible` keyboard outlines' },
              { id: 'c', text: 'Ensuring normal body text reaches >= 4.5:1 contrast and touch targets reach >= 44px' },
              { id: 'd', text: 'Indicating pass/fail solely with a 6px colored dot' },
            ],
            correctOptionIds: ['a', 'b', 'c'],
            explanation:
              'Icon+text pairing, visible focus rings, contrast, and ample target sizing guarantee usability across vision and motor needs.',
          },
          {
            id: 'q-ux-3',
            type: 'drag-to-order',
            prompt: 'Order the 60-30-10 visual surface ratio from largest area to smallest focal accent:',
            items: [
              { id: 'ux-2', text: '30% Structural card surfaces and clean hairline dividers' },
              { id: 'ux-3', text: '10% High-intent primary actions and active focal accents' },
              { id: 'ux-1', text: '60% Calm dominant neutral background canvas' },
            ],
            correctOrder: ['ux-1', 'ux-2', 'ux-3'],
            explanation:
              'Restrained neutral canvases let crisp cards stand out cleanly while reserving bold focal accent strictly for primary CTAs.',
          },
          {
            id: 'q-ux-4',
            type: 'multiple-choice',
            prompt:
              'An outer card has `border-radius: 16px` and `padding: 8px`. What inner element radius maintains concentric curve harmony?',
            options: [
              { id: 'a', text: '8px (`r_outer - padding`)' },
              { id: 'b', text: '24px' },
              { id: 'c', text: '32px' },
              { id: 'd', text: '0px only' },
            ],
            correctOptionId: 'a',
            explanation:
              'Matching `r_inner = r_outer - padding` ensures nested corners share identical center geometry.',
          },
          {
            id: 'q-ux-5',
            type: 'multiple-choice',
            prompt:
              'Why must fluid CSS `clamp()` font sizes mix `rem` with `vw` (e.g., `1rem + 2vw`) instead of pure `vw`?',
            options: [
              { id: 'a', text: 'Pure `vw` ignores user browser text-zoom preferences; adding `rem` keeps zoom accessible' },
              { id: 'b', text: 'Pure `vw` only works inside `<table>` tags' },
              { id: 'c', text: '`rem` turns fonts italic automatically' },
              { id: 'd', text: 'Browsers block `clamp()` unless `rem` comes first' },
            ],
            correctOptionId: 'a',
            explanation:
              'Including a `rem`-scaled component preserves browser zoom responsiveness for low-vision readers.',
          },
        ],
      },
    ],
  },
];
