import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';
import { aiEngineerFoundationModules } from './aiEngineerFoundationModules';

export const aiEngineerCourse: Course = {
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
      ...aiEngineerFoundationModules,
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
};
