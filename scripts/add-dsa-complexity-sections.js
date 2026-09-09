'use strict';
/**
 * Adds a top-of-file complexity section to every DSA map box.
 * Existing Complexity & Derivation sections are left untouched.
 */
const fs = require('fs');
const fm = require('../server/frontmatter');
const review = require('../server/review');
const store = require('../server/store');

const DEFAULT = [
  '- **Typical time:** Depends on the selected pattern and operation sequence.',
  '- **Typical space:** Track auxiliary structures, recursion depth, and output separately.',
  '- **Quick derivation:** Name the unit of work, count how many times it can happen, then multiply by the cost of the helper structure.'
].join('\n');

const complexity = {
  'DSA & Algorithms': [
    '- **Typical time:** This root has no single runtime; each child room contributes its own pattern cost.',
    '- **Typical space:** This root has no single space bound; space is decided by the chosen data structure, recursion stack, and output.',
    '- **Quick derivation:** First classify the input signal, then derive from the selected room: one pass, halving, traversal, frontier, DP table, or proof-driven greedy.'
  ].join('\n'),
  'Room 1 · Linear Scans': [
    '- **Typical time:** O(n) to O(n log n), depending on whether sorting is required before the scan.',
    '- **Typical space:** O(1) for pointer scans, O(k) to O(n) when counts, seen sets, or prefix maps are carried.',
    '- **Quick derivation:** Linear rooms win by making every index enter and leave the maintained state a bounded number of times.'
  ].join('\n'),
  'Big-O & Amortised Cost': [
    '- **Typical time:** O(1), O(log n), O(n), O(n log n), O(n^2), or exponential depending on the counted operation.',
    '- **Typical space:** Count explicit containers plus implicit stack depth; output space is usually reported separately.',
    '- **Quick derivation:** Pick the repeated unit, count loop nesting or branching depth, then collapse constants and lower-order terms.'
  ].join('\n'),
  'Arrays & Hashing': [
    '- **Typical time:** O(n) for one pass with O(1) expected hash lookups.',
    '- **Typical space:** O(n) worst case for seen values, counts, or grouped buckets.',
    '- **Quick derivation:** Each element is visited once; the hash table replaces an inner scan with expected constant-time lookup/update.'
  ].join('\n'),
  'Two Pointers': [
    '- **Typical time:** O(n) after any required sort; O(n log n) total if sorting is part of the solution.',
    '- **Typical space:** O(1) beyond output for pointer-only scans.',
    '- **Quick derivation:** Each pointer moves monotonically and never rewinds, so total pointer moves are bounded by the array length.'
  ].join('\n'),
  'Sliding Window': [
    '- **Typical time:** O(n) for most windows; O(n log k) if the window uses a heap or balanced tree.',
    '- **Typical space:** O(k) or O(distinct) for the maintained window state.',
    '- **Quick derivation:** The right edge advances n times and the left edge advances at most n times, so the loop is linear.'
  ].join('\n'),
  'Prefix Sums & Difference Arrays': [
    '- **Typical time:** O(n) to build; O(1) per range query or range update marker.',
    '- **Typical space:** O(n) for the prefix or difference array; O(n) more if a prefix-count map is needed.',
    '- **Quick derivation:** Pay once to store cumulative state, then any range becomes subtraction of two stored boundaries.'
  ].join('\n'),
  'Intervals': [
    '- **Typical time:** O(n log n) from sorting, then O(n) for the sweep.',
    '- **Typical space:** O(1) extra if sorting in place and output is excluded; O(n) including merged output.',
    '- **Quick derivation:** Sorting creates local adjacency, so each interval only needs to compare with the currently open interval.'
  ].join('\n'),
  'Room 2 · Ordered Search': [
    '- **Typical time:** O(log n), O(n log k), or O(n) depending on whether the order buys halving, heap replacement, or a stack sweep.',
    '- **Typical space:** O(1) for binary search, O(k) for heaps, O(n) for monotonic stacks.',
    '- **Quick derivation:** Ordered-search tools are justified by the amount of search space they discard per comparison or pop.'
  ].join('\n'),
  'Binary Search': [
    '- **Typical time:** O(log n) over a sorted array or monotonic answer range.',
    '- **Typical space:** O(1) iterative; O(log n) if written recursively.',
    '- **Quick derivation:** Every check halves the remaining candidate interval, so n candidates become n/2, n/4, ... until one remains.'
  ].join('\n'),
  'Binary Search on Answer': [
    '- **Typical time:** O(check_cost * log range), commonly O(n log M).',
    '- **Typical space:** Usually O(1) beyond the input unless the feasibility check builds state.',
    '- **Quick derivation:** Binary search tries O(log M) candidate answers; each candidate runs one monotonic feasibility check.'
  ].join('\n'),
  'Sorting & Custom Comparators': [
    '- **Typical time:** O(n log n) for comparison sort; O(n + k) for counting/radix when key range is bounded.',
    '- **Typical space:** O(1) to O(n), depending on sort stability and language implementation.',
    '- **Quick derivation:** Comparison sorting needs enough comparisons to distinguish n! orders, giving the n log n lower bound.'
  ].join('\n'),
  'Heaps & Top-K': [
    '- **Typical time:** O(n log k) for bounded top-k; O(n log n) if all items are pushed and popped.',
    '- **Typical space:** O(k) for a bounded heap, O(n) for a full heap.',
    '- **Quick derivation:** Each candidate may trigger one heap push/pop, and heap height is log of the heap size.'
  ].join('\n'),
  'Two Heaps (Running Median)': [
    '- **Typical time:** O(log n) per insert, O(1) per median read.',
    '- **Typical space:** O(n) for all stream elements split across the two heaps.',
    '- **Quick derivation:** Rebalancing moves at most one root between heaps; every heap insertion/removal costs logarithmic height.'
  ].join('\n'),
  'Stacks & Monotonic Stack': [
    '- **Typical time:** O(n).',
    '- **Typical space:** O(n) worst case for the stack.',
    '- **Quick derivation:** Each element is pushed once and popped at most once, so the nested-looking while loop is still linear.'
  ].join('\n'),
  'Room 3 · Recursive Structures': [
    '- **Typical time:** O(n) for traversals; exponential for unconstrained backtracking before pruning.',
    '- **Typical space:** O(h) recursion stack for trees/lists, O(n) for copies/visited sets, or O(branching^depth) output.',
    '- **Quick derivation:** Count nodes/choices visited, then add stack depth separately from any generated output.'
  ].join('\n'),
  'Linked Lists': [
    '- **Typical time:** O(n) for traversal or rewiring.',
    '- **Typical space:** O(1) for iterative rewiring; O(n) if recursion or auxiliary maps are used.',
    '- **Quick derivation:** There is no random access, so any operation that must find a position pays one pointer walk.'
  ].join('\n'),
  'Trees & Traversal': [
    '- **Typical time:** O(n) for DFS/BFS over all nodes.',
    '- **Typical space:** O(h) for recursive DFS stack, O(w) for BFS queue, O(n) worst case.',
    '- **Quick derivation:** Each node contributes constant work once; the auxiliary bound is the largest active frontier or call stack.'
  ].join('\n'),
  'Binary Search Trees': [
    '- **Typical time:** O(h) per search/insert/delete, O(log n) when balanced and O(n) when skewed.',
    '- **Typical space:** O(h) recursive, O(1) iterative.',
    '- **Quick derivation:** Each comparison chooses one child and discards the other subtree; the number of choices equals tree height.'
  ].join('\n'),
  'Tries (Prefix Trees)': [
    '- **Typical time:** O(L) per insert/search where L is word length.',
    '- **Typical space:** O(total characters stored) across all inserted words.',
    '- **Quick derivation:** Each character is one edge traversal; branching factor affects constants, not the length-based bound.'
  ].join('\n'),
  'Backtracking': [
    '- **Typical time:** O(branching^depth) before pruning; common families are O(2^n), O(n!), or O(k^n).',
    '- **Typical space:** O(depth) recursion stack plus O(output size) if materialising answers.',
    '- **Quick derivation:** Draw the decision tree: choices per level multiplied across levels gives the upper bound.'
  ].join('\n'),
  'Room 4 · Graphs': [
    '- **Typical time:** O(V + E) for traversal families, O(E log V) when a priority queue is central.',
    '- **Typical space:** O(V + E) for adjacency plus O(V) for visited/frontier structures.',
    '- **Quick derivation:** Graph costs are counted by vertices and edges, not array length; every adjacency-list edge is inspected at most a bounded number of times.'
  ].join('\n'),
  'Graph Representation & Traversal': [
    '- **Typical time:** O(V + E) with adjacency lists.',
    '- **Typical space:** O(V + E) for the graph plus O(V) for visited and recursion/queue.',
    '- **Quick derivation:** Each vertex is marked once and each adjacency entry is scanned once.'
  ].join('\n'),
  'BFS & Shortest Path (Unweighted)': [
    '- **Typical time:** O(V + E).',
    '- **Typical space:** O(V) for visited, distance, and queue, excluding graph storage.',
    '- **Quick derivation:** BFS enqueues each vertex once and scans each outgoing edge from the dequeued vertex once.'
  ].join('\n'),
  'Topological Sort': [
    '- **Typical time:** O(V + E).',
    '- **Typical space:** O(V + E) for adjacency plus O(V) for indegrees/queue or recursion state.',
    '- **Quick derivation:** Build indegrees by scanning edges once, then remove each vertex and edge once.'
  ].join('\n'),
  'Union-Find (DSU)': [
    '- **Typical time:** Almost O(1) amortised per union/find, formally O(alpha(n)) with path compression and union by rank/size.',
    '- **Typical space:** O(n) for parent and rank/size arrays.',
    '- **Quick derivation:** Compression flattens future paths and rank limits height; the inverse-Ackermann factor is effectively constant in interviews.'
  ].join('\n'),
  'Dijkstra & Weighted Paths': [
    '- **Typical time:** O((V + E) log V) with adjacency lists and a binary heap.',
    '- **Typical space:** O(V + E) for graph plus O(V) distances and heap entries, sometimes O(E) heap entries with lazy deletion.',
    '- **Quick derivation:** Each edge relaxation may push a heap candidate; heap operations cost log V.'
  ].join('\n'),
  'Minimum Spanning Tree': [
    '- **Typical time:** O(E log E) for Kruskal, or O(E log V) for Prim with a heap.',
    '- **Typical space:** O(V + E) depending on edge storage and DSU/heap.',
    '- **Quick derivation:** Kruskal sorts edges then does near-constant DSU checks; Prim grows a frontier using heap replacement.'
  ].join('\n'),
  'Room 5 · Optimisation': [
    '- **Typical time:** O(states * transition_cost) for DP; O(n log n) or O(n) for many greedy patterns.',
    '- **Typical space:** O(states), often reducible when only the previous row/state is needed.',
    '- **Quick derivation:** DP counts the table cells; greedy counts the sorting/sweep and separately justifies why local choices are enough.'
  ].join('\n'),
  'DP Foundations: State & Transition': [
    '- **Typical time:** O(number_of_states * choices_per_state).',
    '- **Typical space:** O(number_of_states), reducible when dependencies are local.',
    '- **Quick derivation:** Define the state variables, multiply their ranges, then multiply by the work to compute one state.'
  ].join('\n'),
  'Knapsack Family': [
    '- **Typical time:** O(n * capacity_or_target).',
    '- **Typical space:** O(n * capacity) for the full table, often O(capacity) with rolling rows.',
    '- **Quick derivation:** Each item crosses each reachable capacity/target once; include/exclude is constant work per cell.'
  ].join('\n'),
  'Grid & Two-Sequence DP': [
    '- **Typical time:** O(rows * cols) or O(lenA * lenB).',
    '- **Typical space:** O(rows * cols), often reducible to one row/column if reconstruction is not needed.',
    '- **Quick derivation:** Every cell depends on a fixed set of neighboring cells, so one fill of the matrix gives the bound.'
  ].join('\n'),
  'Greedy': [
    '- **Typical time:** Usually O(n log n) when sorting is needed, otherwise O(n).',
    '- **Typical space:** Usually O(1) beyond input/output unless a heap or set backs the choice.',
    '- **Quick derivation:** Count preprocessing first, then the one-pass local-choice sweep; correctness comes from the exchange argument, not the loop count.'
  ].join('\n'),
  'Huffman Coding & Decoding': [
    '- **Typical time:** O(k log k) to build the Huffman tree for k distinct symbols; O(m) to decode m bits.',
    '- **Typical space:** O(k) for the heap, tree, and code table; O(h) traversal depth while decoding, where h is tree height.',
    '- **Quick derivation:** Building performs k-1 merges, each with two heap pops and one push at O(log k). Decoding consumes each encoded bit exactly once as one tree edge traversal.'
  ].join('\n'),
  'Room 6 · Execution': [
    '- **Typical time:** No inherent algorithmic bound; this room is about deriving and communicating the bound of the chosen solution.',
    '- **Typical space:** No inherent space bound; explicitly account for call stack, helper containers, and output.',
    '- **Quick derivation:** State the dominant operation, justify why it dominates, then mention any hidden cost like sorting or heap operations.'
  ].join('\n'),
  'The First Five Minutes': [
    '- **Typical time:** Not an algorithm; it controls solution selection before implementation.',
    '- **Typical space:** Not applicable except for the design you choose.',
    '- **Quick derivation:** Use the opening minutes to identify n, constraints, sortedness, contiguity, graph shape, and whether brute force can be collapsed.'
  ].join('\n'),
  'Complexity Narration & Trade-offs': [
    '- **Typical time:** Not a standalone runtime; it is the explanation of the selected algorithm runtime.',
    '- **Typical space:** Not a standalone space bound; include auxiliary and implicit stack costs.',
    '- **Quick derivation:** Derive aloud from counted events, then contrast the trade-off that bought the improvement.'
  ].join('\n'),
  'Testing & Self-Debugging': [
    '- **Typical time:** Test execution cost follows the candidate algorithm plus the number of test cases.',
    '- **Typical space:** Test scaffolding is usually O(1) extra, unless large generated fixtures are built.',
    '- **Quick derivation:** Use tests to hit the boundaries that most often change complexity behavior: empty, one item, all same, sorted, skewed, and dense.'
  ].join('\n'),
  'Common Traps': [
    '- **Typical time:** Trap-dependent; the common failure is accidentally adding a nested scan, repeated copy, or unbounded recursion.',
    '- **Typical space:** Trap-dependent; watch implicit copies, slices, recursion stacks, and retained visited state.',
    '- **Quick derivation:** When debugging complexity, search for work repeated per element or per recursion branch that could have been cached or moved outside.'
  ].join('\n')
};

Object.assign(complexity, {
  'Frequency & Counting': complexity['Arrays & Hashing'],
  'Prefix-Index Maps': complexity['Prefix Sums & Difference Arrays'],
  'Fast & Slow Pointers': complexity['Two Pointers'],
  'Opposite-End Squeeze': complexity['Two Pointers'],
  'Fixed-Size Window': complexity['Sliding Window'],
  'Variable Window with Counts': complexity['Sliding Window'],
  'Line Sweep': complexity['Intervals'],
  'Segment Tree': [
    '- **Typical time:** O(n) to build, O(log n) per point/range update or query.',
    '- **Typical space:** O(n), commonly up to 4n slots for an array-backed tree.',
    '- **Quick derivation:** Each query/update descends one root-to-leaf path or visits a bounded number of nodes per level across log n levels.'
  ].join('\n'),
  'Rotated & Boundary Variants': complexity['Binary Search'],
  'K-Way Merge': [
    '- **Typical time:** O(N log k), where N is total items and k is the number of sorted streams.',
    '- **Typical space:** O(k) for the heap, plus output.',
    '- **Quick derivation:** Each output item causes one heap pop and usually one replacement push; heap height is log k.'
  ].join('\n'),
  'Histogram & Rectangle Family': complexity['Stacks & Monotonic Stack'],
  'Data Structure Design': [
    '- **Typical time:** Target O(1) or O(log n) per operation, depending on the required API.',
    '- **Typical space:** O(n) for stored items and indexes.',
    '- **Quick derivation:** Derive per method, not per class: each API call should name its lookup, update, eviction, or ordering cost.'
  ].join('\n'),
  'Dummy-Head Rewiring': complexity['Linked Lists'],
  'Post-Order Reporting': complexity['Trees & Traversal'],
  'Level-Order & BFS on Trees': complexity['Trees & Traversal'],
  'Validation With Bounds': complexity['Binary Search Trees'],
  'Pruning & Duplicate Handling': complexity['Backtracking'],
  'Grid as Graph': [
    '- **Typical time:** O(rows * cols), equivalent to O(V + E) with at most four edges per cell.',
    '- **Typical space:** O(rows * cols) for visited/frontier in the worst case.',
    '- **Quick derivation:** Each cell becomes a vertex; each direction check is constant, so traversal is linear in cell count.'
  ].join('\n'),
  'Multi-Source BFS': [
    '- **Typical time:** O(V + E), often O(rows * cols) on grids.',
    '- **Typical space:** O(V) for the queue and distance/visited state.',
    '- **Quick derivation:** Starting from many sources changes the initial queue, not the fact that each vertex is processed once.'
  ].join('\n'),
  'LIS & Subsequence Family': [
    '- **Typical time:** O(n^2) for classic DP, O(n log n) for patience-sorting LIS length.',
    '- **Typical space:** O(n).',
    '- **Quick derivation:** DP compares each pair once; the optimized version binary-searches replacement positions in the tails array.'
  ].join('\n'),
  'State-Machine DP': [
    '- **Typical time:** O(n * states * transitions), usually O(n) when states and transitions are constant.',
    '- **Typical space:** O(states), often O(1).',
    '- **Quick derivation:** For each index/day, update a fixed set of legal states from the previous step.'
  ].join('\n'),
  'Interval DP': [
    '- **Typical time:** Usually O(n^3) for split-point interval DP, sometimes O(n^2) when transitions are constant.',
    '- **Typical space:** O(n^2).',
    '- **Quick derivation:** There are O(n^2) intervals, and each interval may try O(n) split points.'
  ].join('\n'),
  'The Exchange Argument': complexity['Greedy'],
  'Divide and Conquer': [
    '- **Typical time:** Often O(n log n) when work is split evenly with O(n) merge work; use the recurrence for exact bounds.',
    '- **Typical space:** O(log n) stack for balanced recursion, plus any merge buffers.',
    '- **Quick derivation:** Write T(n) = aT(n/b) + f(n), then compare merge work per level across log n levels.'
  ].join('\n')
});

function complexityBlock(text) {
  return `## Complexity & Derivation\n\n${text.trim()}\n`;
}

function insertAfterMemoryHooks(body, text) {
  const src = String(body || '');
  if (/(^|\n)##\s+Complexity & Derivation\s*\n/i.test(src)) return src;
  const re = /(^|\n)(##\s+Memory Hooks\s*\n[\s\S]*?)(?=\n##\s|$)/i;
  if (re.test(src)) {
    return src.replace(re, (match, lead, hooks) => `${lead}${hooks.trimEnd()}\n\n${complexityBlock(text)}`);
  }
  return `${complexityBlock(text)}\n${src.trimStart()}`;
}

let added = 0;
let missingSpecific = 0;

for (const node of store.readTab('dsa')) {
  const text = complexity[node.data.label] || DEFAULT;
  if (!complexity[node.data.label]) missingSpecific += 1;
  const body = insertAfterMemoryHooks(node.body, text);
  if (body === node.body) continue;
  const data = { ...node.data, last_updated: review.today() };
  fs.writeFileSync(node.file, fm.stringify(data, body), 'utf8');
  added += 1;
}

console.log(JSON.stringify({ added, missingSpecific }, null, 2));
