import { CourseModule } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';

export const dataEngineerFoundationModules: CourseModule[] = [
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
];
