import { Course } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';
import { algorithmsDsaMasteryFoundationModules } from './algorithmsDsaMasteryFoundationModules';

export const algorithmsDsaMasteryCourse: Course = {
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
      ...algorithmsDsaMasteryFoundationModules,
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
};
