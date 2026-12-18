import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';
import { dataEngineerFoundationModules } from './dataEngineerFoundationModules';

export const dataEngineerCourse: Course = {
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
      ...dataEngineerFoundationModules,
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
};
