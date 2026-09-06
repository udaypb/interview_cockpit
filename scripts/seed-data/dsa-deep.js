'use strict';
/**
 * DSA depth-3 expansion + cross-links.
 * `children` keys are the exact `label` of the parent topic in dsa.js.
 * `links` keys/values are labels too - the seeder resolves them to ids.
 */
module.exports = {
  children: {
    'Arrays & Hashing': [
      {
        label: 'Frequency & Counting', glyph: '🔢', difficulty: 'easy', source: 'neetcode', tags: ['pattern'],
        picture: 'A tally chart on the wall: one stroke per sighting.',
        hooks: ['**Anagram, duplicate, "k most common" ⇒ count first, compare after.** Counting collapses ordering questions into equality questions.',
                '**Fixed alphabet ⇒ array, not map.** 26 letters or 128 ASCII: an int array is faster, allocation-free, and easier to diff.'],
        core: 'Building a frequency table is a single O(n) pass that turns "are these the same multiset" and "which appears most" into O(1) comparisons or a heap over at most k distinct keys.',
        signals: ['"anagram"', '"appears more than n/2 times"', '"k most frequent"'],
        pitfalls: ['Comparing maps by reference instead of contents.'],
        practice: ['Valid Anagram', 'Top K Frequent Elements', 'Majority Element']
      },
      {
        label: 'Prefix-Index Maps', glyph: '📍', difficulty: 'medium', source: 'algomonster', tags: ['pattern', 'underrated'],
        picture: 'A map from "value I saw" to "where I saw it".',
        hooks: ['**Store the index, not just the presence.** The moment a problem wants a distance, span, or "the other half of the pair", you need where, not whether.'],
        core: 'Keeping value → index while scanning lets you answer "has the complement appeared, and where?" in one pass, which is the mechanism behind Two Sum and most longest-span problems.',
        signals: ['"return the indices"', '"longest subarray with property X"'],
        pitfalls: ['Overwriting an earlier index when the problem wants the *first* occurrence.'],
        practice: ['Two Sum', 'Longest Consecutive Sequence', 'Contiguous Array']
      }
    ],
    'Two Pointers': [
      {
        label: 'Fast & Slow Pointers', glyph: '🐢🐇', difficulty: 'medium', source: 'neetcode', tags: ['pattern'],
        picture: 'Two runners on a circular track: if it loops, the fast one laps the slow one.',
        hooks: ['**Cycle, middle, or n-th from the end — all one pass, O(1) space.** Hare moves two, tortoise moves one.',
                '**Finding the cycle *start*: reset one pointer to head, then move both one step.** They meet at the entrance. Memorise it; the proof is not worth deriving live.'],
        core: 'Two pointers at different speeds turn "I need to know something about position relative to the end/loop" into a single traversal without extra memory.',
        signals: ['"detect a cycle"', '"middle of the linked list"', '"remove n-th from end"'],
        pitfalls: ['Not null-checking `fast.next` before `fast.next.next`.'],
        practice: ['Linked List Cycle II', 'Middle of the Linked List', 'Find the Duplicate Number']
      },
      {
        label: 'Opposite-End Squeeze', glyph: '🤏', difficulty: 'medium', source: 'algomonster', tags: ['pattern'],
        picture: 'Two hands closing on a sorted ruler from both ends.',
        hooks: ['**Each move must provably change the answer in one direction** — that is why sortedness is required, and why you can discard the pair you just left.'],
        core: 'On sorted input, moving the left pointer strictly increases the sum and the right strictly decreases it, so every pair is eliminated in constant time and the scan is O(n).',
        signals: ['sorted + target', '"container with most water"', '"3Sum"'],
        pitfalls: ['Forgetting to skip duplicates in 3Sum, producing repeated triples.'],
        practice: ['Two Sum II', '3Sum', 'Container With Most Water']
      }
    ],
    'Sliding Window': [
      {
        label: 'Fixed-Size Window', glyph: '📐', difficulty: 'easy', source: 'algomonster', tags: ['pattern'],
        picture: 'A frame welded to width k, sliding one notch at a time.',
        hooks: ['**Add the entering element, remove the leaving one.** No inner while-loop — that is what makes fixed windows the easy half of the family.'],
        core: 'When k is given, the window never changes size, so each step is one addition and one subtraction and the whole scan is O(n) with O(1) state.',
        signals: ['"subarray of size k"', '"average of every k consecutive"'],
        pitfalls: ['Recomputing the sum of the window each step, silently making it O(nk).'],
        practice: ['Maximum Average Subarray I', 'Sliding Window Maximum', 'Permutation in String']
      },
      {
        label: 'Variable Window with Counts', glyph: '🎚️', difficulty: 'hard', source: 'neetcode', tags: ['pattern', 'high-frequency'],
        picture: 'A frame that breathes: it inflates until it breaks a rule, then exhales.',
        hooks: ['**Two counters, one loop**: a map of what is inside, and how many requirements are currently satisfied. Shrink `while` invalid, not `if`.',
                '**Record the answer at the right moment** — after shrinking for minimum-length problems, before shrinking for maximum-length ones. Getting this backwards is the classic bug.'],
        core: 'The window carries a running count of its contents plus a "how many constraints are met" scalar, so validity is O(1) to check on every move rather than O(k) to recompute.',
        signals: ['"smallest substring containing all of T"', '"longest with at most K distinct"', '"longest after at most k replacements"'],
        pitfalls: ['Decrementing a count without also decrementing the satisfied-constraint counter.'],
        practice: ['Minimum Window Substring', 'Longest Repeating Character Replacement', 'Longest Substring with At Most K Distinct']
      }
    ],
    'Intervals': [
      {
        label: 'Line Sweep', glyph: '🧹', difficulty: 'hard', source: 'algomonster', tags: ['pattern', 'underrated'],
        picture: 'A broom moving left to right, counting doors opening and closing.',
        hooks: ['**Turn each interval into two events: +1 at start, −1 at end. Sort the events, sweep, track the running total.** The peak of that total is your answer.'],
        core: 'Decomposing intervals into boundary events removes the interval structure entirely, reducing "maximum overlap" to a prefix-sum over sorted points.',
        signals: ['"maximum number of concurrent meetings"', '"minimum rooms required"', '"busiest time"'],
        pitfalls: ['Tie-breaking wrong when an interval ends exactly where another begins — decide whether that counts as overlap.'],
        practice: ['Meeting Rooms II', 'Car Pooling', 'My Calendar II']
      }
    ],
    'Binary Search': [
      {
        label: 'Rotated & Boundary Variants', glyph: '🔄', difficulty: 'medium', source: 'neetcode', tags: ['pattern'],
        picture: 'A phone book someone cut once and swapped the halves.',
        hooks: ['**One half is always still sorted — find which, then decide if the target lives there.** That single test drives every rotated-array problem.',
                '**Write every search as "leftmost index where isOk is true".** One template removes the off-by-one panic from the entire family.'],
        core: 'Rotation preserves local monotonicity: comparing mid against the endpoints reveals which side is ordered, so the halving invariant survives.',
        signals: ['"rotated sorted array"', '"first/last position of element"', '"find peak"'],
        pitfalls: ['Duplicates break the "which half is sorted" test — worst case degrades to O(n).'],
        practice: ['Search in Rotated Sorted Array', 'Find Minimum in Rotated Sorted Array', 'Find First and Last Position']
      }
    ],
    'Heaps & Top-K': [
      {
        label: 'K-Way Merge', glyph: '🪢', difficulty: 'hard', source: 'algomonster', tags: ['pattern'],
        picture: 'K sorted queues feeding one conveyor, a referee always picking the smallest head.',
        hooks: ['**Heap holds one candidate per list — never the whole data.** Size k, not n. That is the memory pitch and the reason this scales to streams.'],
        core: 'Pushing only the current head of each list keeps the heap at size k, giving O(N log k) to merge N total elements — strictly better than concatenate-and-sort.',
        signals: ['"merge k sorted lists"', '"smallest range covering all lists"', 'external sorting'],
        pitfalls: ['Pushing entire lists into the heap and losing the k-space advantage.'],
        practice: ['Merge K Sorted Lists', 'Kth Smallest Element in a Sorted Matrix', 'Smallest Range Covering Elements from K Lists']
      }
    ],
    'Stacks & Monotonic Stack': [
      {
        label: 'Histogram & Rectangle Family', glyph: '🏙️',
        difficulty: 'hard', source: 'neetcode', tags: ['pattern', 'trap'],
        picture: 'A city skyline where each building asks how far left and right it can stretch.',
        hooks: ['**Each bar is limited by the first shorter bar on each side** — which is exactly two monotonic-stack queries. Popping gives you both boundaries at once.'],
        core: 'When a bar is popped, the new top is its left boundary and the current index is its right boundary, so the maximal rectangle through that bar is computable in O(1) at pop time.',
        signals: ['"largest rectangle in histogram"', '"maximal rectangle" in a binary matrix', '"trapping rain water" (stack variant)'],
        pitfalls: ['Forgetting the sentinel bar of height 0 that drains the stack at the end.'],
        practice: ['Largest Rectangle in Histogram', 'Maximal Rectangle', 'Trapping Rain Water']
      }
    ],
    'Linked Lists': [
      {
        label: 'Dummy-Head Rewiring', glyph: '🎩', difficulty: 'easy', source: 'algomonster', tags: ['pattern'],
        picture: 'A fake first carriage bolted to the train so the real first one is never a special case.',
        hooks: ['**Allocate a dummy node before the head and return `dummy.next`.** Head insertion and head deletion stop being edge cases — free correctness for one line.'],
        core: 'Most linked-list bugs are the head being special. A sentinel makes every node have a predecessor, so one uniform rewiring path handles all positions.',
        signals: ['"remove nodes"', '"merge two lists"', '"partition list"'],
        pitfalls: ['Returning `dummy` instead of `dummy.next`.'],
        practice: ['Remove Nth Node From End', 'Merge Two Sorted Lists', 'Partition List']
      }
    ],
    'Trees & Traversal': [
      {
        label: 'Post-Order Reporting', glyph: '📤', difficulty: 'medium', source: 'algomonster', tags: ['pattern', 'must-know'],
        picture: 'Every child hands its parent a small report before the parent speaks.',
        hooks: ['**Decide what one node returns to its parent, and the recursion writes itself.** Height? Sum? A (isBalanced, height) pair? Name the return type first.',
                '**"Compute something from below" is always post-order.** Diameter, balance, subtree sums, and LCA all fall out of it.'],
        core: 'Post-order visits both children before the parent, so a node can combine finished results from below. Returning a small tuple avoids the global mutable state that breaks on a second call.',
        signals: ['"diameter"', '"is balanced"', '"maximum path sum"', '"lowest common ancestor"'],
        pitfalls: ['Using a global variable to accumulate the answer and forgetting to reset it.'],
        practice: ['Diameter of Binary Tree', 'Balanced Binary Tree', 'Binary Tree Maximum Path Sum']
      },
      {
        label: 'Level-Order & BFS on Trees', glyph: '🪜', difficulty: 'easy', source: 'neetcode', tags: ['pattern'],
        picture: 'Reading a family tree one generation at a time, left to right.',
        hooks: ['**Snapshot the queue length at the top of the loop — that is one level.** Every "per level" problem is that one line.'],
        core: 'Processing exactly the nodes queued at the start of an iteration isolates a level, which is what gives you level sums, right-side views and zigzag order.',
        signals: ['"level order"', '"right side view"', '"minimum depth"', '"zigzag"'],
        pitfalls: ['Reading `queue.length` inside the loop after you have already pushed children.'],
        practice: ['Binary Tree Level Order Traversal', 'Binary Tree Right Side View', 'Minimum Depth of Binary Tree']
      }
    ],
    'Binary Search Trees': [
      {
        label: 'Validation With Bounds', glyph: '🚧', difficulty: 'medium', source: 'neetcode', tags: ['pattern', 'trap'],
        trap: true,
        picture: 'Every node handed a permitted range by its parent, not just a glance at its two children.',
        hooks: ['**Pass (min, max) down; do not compare only with the immediate children.** The local check passes on trees that are not BSTs — this is the single most common wrong answer in the whole tree family.'],
        core: 'The BST property is global: every node in a left subtree must be below the ancestor, not merely below its parent. Carrying bounds downward enforces the global invariant in one pass.',
        signals: ['"validate BST"', '"recover BST"'],
        pitfalls: ['Using int min/max as sentinels when node values can equal them — use null or long.'],
        practice: ['Validate Binary Search Tree', 'Recover Binary Search Tree']
      }
    ],
    'Backtracking': [
      {
        label: 'Pruning & Duplicate Handling', glyph: '✂️', difficulty: 'hard', source: 'algomonster', tags: ['pattern', 'trap'],
        trap: true,
        picture: 'A maze where you refuse to enter corridors already known to dead-end, and never walk the same fork twice.',
        hooks: ['**Sort first, then skip a sibling equal to the previous one at the same depth.** That one line is how duplicate subsets and permutations are eliminated.',
                '**Prune before recursing, not after.** Checking the constraint at the top of the child call is what turns TLE into accepted.'],
        core: 'The search tree size is the complexity, so the only real optimisation is not entering branches. Deduplication is a sibling-level rule; pruning is a constraint check moved earlier.',
        signals: ['input contains duplicates', '"combination sum II"', '"permutations II"'],
        pitfalls: ['Deduping with a set of results at the end — correct but far slower, and interviewers notice.'],
        practice: ['Subsets II', 'Combination Sum II', 'Permutations II']
      }
    ],
    'Graph Representation & Traversal': [
      {
        label: 'Grid as Graph', glyph: '🧊', difficulty: 'medium', source: 'neetcode', tags: ['pattern', 'must-know'],
        picture: 'Graph paper where each square holds hands with its four neighbours.',
        hooks: ['**Cell = node, the four directions = edges.** Half of all "matrix" problems are graph problems wearing a disguise.',
                '**Mutate the grid as your visited set** when you are allowed to — no extra memory, and no set lookups.'],
        core: 'Treating a grid as an implicit graph means BFS/DFS apply unchanged; you just generate neighbours arithmetically instead of reading an adjacency list.',
        signals: ['"number of islands"', '"flood fill"', '"surrounded regions"', '"shortest path in a maze"'],
        pitfalls: ['Forgetting bounds checks before indexing a neighbour.'],
        practice: ['Number of Islands', 'Surrounded Regions', 'Pacific Atlantic Water Flow']
      }
    ],
    'BFS & Shortest Path (Unweighted)': [
      {
        label: 'Multi-Source BFS', glyph: '💧', difficulty: 'medium', source: 'algomonster', tags: ['pattern', 'underrated'],
        picture: 'Rain falling on many points at once, every ripple spreading together.',
        hooks: ['**Seed the queue with every source before the first pop.** All sources then expand in lockstep, so the first time a cell is reached it holds the distance to the *nearest* source — one BFS instead of one per source.'],
        core: 'Because BFS expands in ring order, starting with many nodes at distance 0 produces a simultaneous frontier, giving nearest-source distances in a single O(V+E) pass.',
        signals: ['"rotting oranges"', '"distance to nearest 0"', '"walls and gates"'],
        pitfalls: ['Running a separate BFS per source and turning O(V+E) into O(k(V+E)).'],
        practice: ['Rotting Oranges', '01 Matrix', 'Walls and Gates']
      }
    ],
    'DP Foundations: State & Transition': [
      {
        label: 'LIS & Subsequence Family', glyph: '📶', difficulty: 'hard', source: 'neetcode', tags: ['pattern'],
        picture: 'Building the longest rising staircase from scattered blocks.',
        hooks: ['**O(n²) DP is "best ending at i"; the O(n log n) trick is patience sorting** — keep the smallest possible tail for each length and binary search it.'],
        core: 'Subsequence problems allow skipping, so the state is an index plus what you have committed to. Longest Increasing Subsequence is the canonical form, and its tails array is why binary search appears in a DP problem.',
        signals: ['"longest increasing subsequence"', '"russian doll envelopes"', '"number of LIS"'],
        pitfalls: ['Confusing subsequence with substring — the latter is contiguous and usually a window.'],
        practice: ['Longest Increasing Subsequence', 'Russian Doll Envelopes', 'Longest String Chain']
      },
      {
        label: 'State-Machine DP', glyph: '🚦', difficulty: 'hard', source: 'algomonster', tags: ['pattern'],
        picture: 'A traffic light: you are always in exactly one state, and each day you may move.',
        hooks: ['**Name the states out loud: holding / sold / cooling.** Then write one transition per arrow. Stock problems become mechanical the moment the states are named.'],
        core: 'When the constraint is about what you are allowed to do next given what you just did, the state is that mode, and the DP is a small set of interacting recurrences.',
        signals: ['stock buy/sell with cooldown or fees', '"at most k transactions"', 'paint house / no two adjacent'],
        pitfalls: ['Initialising the "holding" state to 0 rather than −infinity, allowing a free purchase.'],
        practice: ['Best Time to Buy and Sell Stock with Cooldown', 'Best Time to Buy and Sell Stock IV', 'House Robber II']
      },
      {
        label: 'Interval DP', glyph: '🎈', difficulty: 'hard', source: 'algomonster', tags: ['pattern', 'rare'],
        picture: 'Choosing which balloon to pop *last* rather than first.',
        hooks: ['**Iterate by interval length, and pick the element handled LAST, not first.** Thinking last is what makes the two sides independent.'],
        core: 'State is (i, j) over a range, and the transition splits on a partition point inside it. Ordering the loops by increasing length guarantees subranges are already solved.',
        signals: ['"burst balloons"', '"matrix chain multiplication"', '"minimum cost to merge stones"'],
        pitfalls: ['Choosing the first element instead of the last and coupling the two subproblems.'],
        practice: ['Burst Balloons', 'Minimum Cost to Cut a Stick', 'Longest Palindromic Subsequence']
      }
    ],
    'Greedy': [
      {
        label: 'The Exchange Argument', glyph: '🔁', difficulty: 'hard', source: 'algomonster', tags: ['meta', 'must-know'],
        picture: 'Swapping any optimal answer one step toward the greedy one, and proving nothing got worse.',
        hooks: ['**Say the proof out loud before you code: "swapping to the greedy choice never makes the answer worse."** If you cannot say it, the problem is DP.'],
        core: 'Greedy correctness rests on the exchange argument — any optimal solution can be transformed step by step into the greedy one without loss. Interviewers grade whether you know greedy needs justification at all.',
        signals: ['scheduling by earliest finish time', '"minimum number of X to cover Y"', 'interval removal'],
        pitfalls: ['Assuming greedy works because the sample passes — coin change with arbitrary denominations is the classic counterexample.'],
        practice: ['Non-overlapping Intervals', 'Minimum Number of Arrows', 'Task Scheduler']
      }
    ]
  },

  links: {
    'Sliding Window': ['Two Pointers', 'Prefix Sums & Difference Arrays', 'Stacks & Monotonic Stack'],
    'Two Pointers': ['Sorting & Custom Comparators', 'Linked Lists'],
    'Prefix Sums & Difference Arrays': ['Arrays & Hashing', 'Line Sweep'],
    'Intervals': ['Sorting & Custom Comparators', 'Greedy'],
    'Binary Search': ['Sorting & Custom Comparators', 'Heaps & Top-K'],
    'Heaps & Top-K': ['Sorting & Custom Comparators'],
    'Backtracking': ['DP Foundations: State & Transition', 'Trees & Traversal'],
    'BFS & Shortest Path (Unweighted)': ['Dijkstra & Weighted Paths', 'Graph Representation & Traversal', 'Level-Order & BFS on Trees'],
    'Dijkstra & Weighted Paths': ['Heaps & Top-K'],
    'Topological Sort': ['Graph Representation & Traversal', 'DP Foundations: State & Transition'],
    'Union-Find (DSU)': ['Minimum Spanning Tree', 'Graph Representation & Traversal'],
    'Greedy': ['DP Foundations: State & Transition', 'Intervals'],
    'DP Foundations: State & Transition': ['Backtracking', 'Big-O & Amortised Cost'],
    'Tries (Prefix Trees)': ['Backtracking', 'Trees & Traversal'],
    'Trees & Traversal': ['Binary Search Trees', 'Graph Representation & Traversal'],
    'Common Traps': ['Big-O & Amortised Cost', 'Validation With Bounds', 'Pruning & Duplicate Handling']
  }
};
