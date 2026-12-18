import { CourseModule } from '@/types/lms';
import { VIDEOS, makeChapterTranscript } from '../videoCatalog';

export const algorithmsDsaMasteryFoundationModules: CourseModule[] = [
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
];
