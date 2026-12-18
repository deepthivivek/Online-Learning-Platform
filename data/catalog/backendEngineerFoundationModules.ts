import { CourseModule } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';

export const backendEngineerFoundationModules: CourseModule[] = [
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
];
