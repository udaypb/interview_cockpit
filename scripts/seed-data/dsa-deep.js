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
      },
{
        label: 'Cyclic Sort & Index-as-Hash', glyph: '♻️', difficulty: 'medium', source: 'algomonster',
complexity: { time: 'O(n).', space: 'O(1) beyond the input.',
  derivation: 'Every swap places at least one value at its final index, so at most n swaps occur across the whole pass.' },
        tags: ['pattern', 'underrated', 'must-know'],
        picture: 'Numbered seats: send every ticket-holder to their own seat and see which seat stays empty.',
        hooks: ['**When values are in the range 1..n, the array IS the hash table.** Place value v at index v−1 and the misplacement tells you the answer — O(n) time, O(1) extra space.',
                '**The tell is "without extra space" plus a bounded value range.** That combination rules out a hash set and points straight here.'],
        core: 'A bounded value range means each value has a home index, so a single pass of swaps sorts by construction. Whatever is left out of place identifies the missing, duplicated or extra element.',
        signals: ['"find the missing number"', '"first missing positive"', '"find all duplicates"', '"without extra space" + values 1..n'],
        pitfalls: ['Using a `for` loop with a single increment while swapping — you must re-check the current index after a swap, so use `while`.',
                   'Off-by-one between value v and index v−1.'],
        practice: ['Missing Number (LC 268)', 'First Missing Positive (LC 41)', 'Find All Duplicates in an Array (LC 442)', 'Set Mismatch (LC 645)']
      },
      {
        label: 'String Building & Parsing', glyph: '🧶', difficulty: 'easy', source: 'foundations',
complexity: { time: 'O(n) with a builder; O(n^2) if you concatenate in a loop.', space: 'O(n) for the output buffer.',
  derivation: 'Immutable strings copy the whole buffer per concatenation, giving 1+2+...+n work; a builder appends in amortised O(1).' },
        tags: ['fundamental', 'trap'],
        trap: true,
        picture: 'Knitting one long scarf instead of re-knitting the whole thing after every stitch.',
        hooks: ['**Concatenating in a loop is O(n²).** Strings are immutable in Java/Python/C#, so `s += c` copies everything each time. Use a builder or a list and join once.',
                '**Parsing is a state machine — say the states out loud.** In a number? In a sign? Just saw a dot? That framing turns the messy string problems into mechanical ones.'],
        core: 'String immutability makes naive building quadratic, and most "hard" string problems are really small state machines over characters plus careful boundary handling.',
        signals: ['building output character by character', '"valid number"/"atoi"/"basic calculator"', '"reverse words"'],
        pitfalls: ['Quadratic concatenation in a hot loop.', 'Unicode: length in code units is not length in characters.'],
        practice: ['String to Integer (atoi) (LC 8)', 'Reverse Words in a String (LC 151)', 'Basic Calculator (LC 224)', 'Valid Number (LC 65)']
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
      },
{
        label: 'Serialize & Reconstruct', glyph: '📦', difficulty: 'hard', source: 'neetcode',
complexity: { time: 'O(n) to serialise and O(n) to rebuild.', space: 'O(n) for the output plus O(h) recursion.',
  derivation: 'Each node is emitted once and consumed once; a hash map of value to index keeps the two-traversal rebuild linear.' },
        tags: ['pattern', 'must-know'],
        picture: 'Flat-packing a tree with null markers so it can be rebuilt with no ambiguity.',
        hooks: ['**Nulls are the shape.** A pre-order walk that emits a sentinel for every empty child is uniquely rebuildable; one that skips nulls is not.',
                '**Two traversals pin a tree without sentinels** — pre-order gives you the root, in-order tells you where it splits. Either sentinels or two orders; never neither.'],
        core: 'Serialisation must preserve structure, not just values. Pre-order with null markers encodes shape inline; the pre-order + in-order pair encodes it by intersection, which is why that pair is the classic reconstruct problem.',
        signals: ['"serialize and deserialize"', '"construct tree from preorder and inorder"', '"encode a tree as a string"'],
        pitfalls: ['Assuming values are unique when reconstructing from two traversals — the index lookup breaks if they are not.',
                   'Using in-order alone, which is ambiguous.'],
        practice: ['Serialize and Deserialize Binary Tree (LC 297)', 'Construct Binary Tree from Preorder and Inorder (LC 105)', 'Serialize and Deserialize BST (LC 449)']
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
    ],
    'Data Structure Design': [
      {
        label: 'Hash Map + Doubly Linked List', glyph: '🔗', difficulty: 'hard', source: 'neetcode',
complexity: { time: 'O(1) for get, put and evict.', space: 'O(capacity) for the map plus one node per entry.',
  derivation: 'Map lookup is O(1); splicing a node with known neighbours is O(1); eviction reads the tail pointer directly.' },
        tags: ['design', 'must-know', 'high-frequency'],
        picture: 'A cloakroom where every ticket knows its exact peg, and the pegs are on a rail you can reorder instantly.',
        hooks: ['**Bolt #1 — O(1) lookup + O(1) reorder.** The map finds the node; the linked list moves it. Neither can do both alone, which is the whole reason they are paired.',
                '**The list is ordered by recency, head to tail.** Touch a key, splice its node to the head. Evict from the tail. No scanning, ever.'],
        core: 'A hash map gives O(1) address-of; a doubly linked list gives O(1) unlink-and-relink because each node carries both neighbours. Together they hit O(1) for get, put and evict — the exact signature LRU demands.',
        signals: ['"LRU cache"', '"LFU cache"', '"O(1) get and put"', 'any cache with eviction'],
        pitfalls: ['Using a singly linked list — you cannot unlink in O(1) without the previous pointer.',
                   'Forgetting to update the map when you evict the tail, leaving a dangling key.'],
        practice: ['LRU Cache (LC 146)', 'LFU Cache (LC 460)', 'Design Browser History (LC 1472)']
      },
      {
        label: 'Array + Index Map', glyph: '🎰', difficulty: 'medium', source: 'algomonster',
complexity: { time: 'O(1) insert, delete and getRandom.', space: 'O(n) for the array plus the index map.',
  derivation: 'Deletion swaps the hole with the last element, so no shifting occurs; random picks one uniform index.' },
        tags: ['design', 'must-know'],
        picture: 'A row of numbered lockers plus a directory; to remove one you swap in the last locker and shorten the row.',
        hooks: ['**Bolt #2 — O(1) random pick + O(1) delete.** An array gives uniform random indexing; a map gives value→index. The trick is deleting by *swapping with the last element* and popping.',
                '**Random access is why you cannot use a set.** Sets have no index, so you cannot pick uniformly at random in O(1).'],
        core: 'Order does not matter, so deletion is free: overwrite the hole with the final element, fix that element index in the map, and shrink. This is the only structure that gives insert, delete and getRandom all in O(1).',
        signals: ['"insert, delete and getRandom in O(1)"', '"randomized set"', 'uniform random sampling with removal'],
        pitfalls: ['Deleting the last element and then trying to fix its index — handle the self-swap case.'],
        practice: ['Insert Delete GetRandom O(1) (LC 380)', 'Insert Delete GetRandom O(1) Duplicates Allowed (LC 381)']
      },
      {
        label: 'Augmented Stack', glyph: '🥞', difficulty: 'easy', source: 'neetcode',
complexity: { time: 'O(1) push, pop and the aggregate query.', space: 'O(n) — one cached aggregate per frame.',
  derivation: 'Each frame stores the aggregate for the prefix beneath it, so a pop restores the previous answer with no recomputation.' },
        tags: ['design'],
        picture: 'Every plate carries a sticky note saying the smallest plate below it.',
        hooks: ['**Bolt #3 — carry the answer up with each frame.** Store (value, min-so-far) per entry instead of recomputing. Push and pop both stay O(1).',
                '**When a query is "the best among everything currently in here", augment rather than scan.**'],
        core: 'A stack already gives O(1) push/pop; the extra invariant is that each frame caches the aggregate for the prefix beneath it, so popping automatically restores the previous answer with no bookkeeping.',
        signals: ['"min stack"/"max stack"', '"O(1) retrieve minimum"', 'stack with a range or increment operation'],
        pitfalls: ['Storing one global min — it is wrong after a pop. The min must be per-frame.'],
        practice: ['Min Stack (LC 155)', 'Design a Stack With Increment Operation (LC 1381)', 'Maximum Frequency Stack (LC 895)']
      },
      {
        label: 'Versioned Entries + Binary Search', glyph: '🕰️', difficulty: 'medium', source: 'algomonster',
complexity: { time: 'O(1) set, O(log n) get for n versions of that key.', space: 'O(total writes) — history is never discarded.',
  derivation: 'Appends arrive in time order so the per-key list is already sorted; a get is a predecessor search over it.' },
        tags: ['design', 'underrated'],
        picture: 'Each key keeps a dated logbook, and you binary search the dates for the last entry at or before your timestamp.',
        hooks: ['**Bolt #4 — point-in-time reads.** Append (timestamp, value) per key, never overwrite. Reads binary search for the newest entry ≤ the requested time.',
                '**Appends keep the list sorted for free**, which is what makes the binary search legal without any sorting step.'],
        core: 'Immutable append-only history per key turns "what was the value at time T" into a predecessor search — O(1) writes, O(log n) reads, and the full history retained.',
        signals: ['"time based key-value store"', '"snapshot"/"version"', '"value at time T"'],
        pitfalls: ['Binary searching for an exact match instead of the floor — the exact timestamp usually is not present.'],
        practice: ['Time Based Key-Value Store (LC 981)', 'Snapshot Array (LC 1146)', 'Online Election (LC 911)']
      },
      {
        label: 'Time-Window Deque', glyph: '🎟️', difficulty: 'medium', source: 'algomonster',
complexity: { time: 'Amortised O(1) per event.', space: 'O(events in the window), or O(buckets) if bucketed.',
  derivation: 'Each event is pushed once and popped once when it expires, so total work is linear in events.' },
        tags: ['design'],
        picture: 'A ticket queue where anything stamped more than five minutes ago is torn off the front.',
        hooks: ['**Bolt #5 — bounded recent history.** Push timestamps on the back; pop from the front while the front is older than the window. Amortised O(1).',
                '**This is a sliding window over time rather than over indices** — same grow-right/shrink-left loop, different axis.'],
        core: 'Because timestamps arrive in non-decreasing order, expiry is always from the front, so a deque keeps exactly the live events with no scanning. Fixed-capacity variants use a circular buffer instead.',
        signals: ['"hit counter"', '"rate limiter"', '"moving average from a data stream"', '"last N seconds"'],
        pitfalls: ['Storing every event when only a per-second count is needed — bucket by second to bound memory.'],
        practice: ['Design Hit Counter (LC 362)', 'Logger Rate Limiter (LC 359)', 'Moving Average from Data Stream (LC 346)']
      },
      {
        label: 'Lazy Iterator & Flattening', glyph: '🪆', difficulty: 'medium', source: 'neetcode',
complexity: { time: 'O(1) amortised per next(); O(total) across a full traversal.', space: 'O(nesting depth), not O(elements).',
  derivation: 'Each container is opened once; the stack only ever holds the current path down the nesting.' },
        tags: ['design'],
        picture: 'Russian dolls opened only when someone actually asks for the next one.',
        hooks: ['**Bolt #6 — produce on demand, never materialise.** Keep a stack of un-opened containers; `next()` unwraps just enough to yield one element.',
                '**`hasNext()` does the real work.** It advances past exhausted layers so `next()` can be trivial — putting that logic in `next()` is what makes these problems messy.'],
        core: 'Flattening eagerly costs O(total) memory and breaks on infinite sources. A stack of iterators defers the work, so memory is proportional to nesting depth rather than element count.',
        signals: ['"design an iterator"', '"flatten nested list"', '"peeking iterator"', '"zigzag iterator"'],
        pitfalls: ['Calling `next()` inside `hasNext()` and consuming an element you have not returned.'],
        practice: ['Flatten Nested List Iterator (LC 341)', 'Peeking Iterator (LC 284)', 'RLE Iterator (LC 900)', 'Binary Search Tree Iterator (LC 173)']
      },
      {
        label: 'Heap + Lazy Deletion', glyph: '🗑️', difficulty: 'hard', source: 'algomonster',
complexity: { time: 'O(log n) amortised per operation.', space: 'O(operations) worst case, since stale entries linger.',
  derivation: 'A stale entry is popped at most once and never re-pushed, so its cost amortises across the operations.' },
        tags: ['design', 'underrated'],
        picture: 'A leaderboard where outdated scores are not erased, just ignored when they surface at the top.',
        hooks: ['**Bolt #7 — running best when entries can change or be removed.** Heaps cannot delete from the middle, so you do not: push the new value and discard stale tops on read.',
                '**Validate at the top, not at the source.** Keep the authoritative value in a map; when you peek, pop anything whose heap value disagrees with the map.'],
        core: 'Lazy deletion trades memory for time: the heap may hold obsolete entries, but each is popped at most once, so amortised cost stays O(log n) and you avoid a bespoke indexed heap.',
        signals: ['"stock price fluctuation"', '"design Twitter feed"', 'running max/min where values update', 'task scheduler with cancellation'],
        pitfalls: ['Forgetting the map check and returning a stale maximum.',
                   'Unbounded growth if stale entries are never popped — trigger cleanup on read.'],
        practice: ['Stock Price Fluctuation (LC 2034)', 'Design Twitter (LC 355)', 'Single-Threaded CPU (LC 1834)']
      }
    ]
  },

  /* Topics appended to existing rooms. */
  branchTopics: {
    'Room 5 · Optimisation': [
      {
        label: 'Bit Manipulation', glyph: '🔟', difficulty: 'medium', source: 'neetcode',
complexity: { time: 'O(1) per bit operation; O(number of bits) to scan a word.', space: 'O(1).',
  derivation: 'A machine word is fixed width, so masking and shifting are single instructions regardless of value.' },
        tags: ['pattern', 'must-know'],
        picture: 'A row of light switches you flip, mask off, and read as one number.',
        hooks: ['**The four moves:** `x & 1` reads the last bit, `x >> 1` drops it, `x & (x-1)` clears the lowest set bit, `x ^ x = 0` cancels pairs. Almost every bit problem is those four.',
                '**XOR is the pair-canceller.** If everything appears twice except one thing, XOR the whole array and the survivor is your answer — O(n) time, O(1) space.'],
        core: 'Integers are fixed-width bit vectors, so set membership over a small universe becomes a single machine word: union is OR, intersection is AND, toggle is XOR, and "is member" is a shift plus AND. That is why bitmasks make exponential subset enumeration cheap.',
        signals: ['"single number"', '"count set bits"', '"without using + or -"', '"subsets of at most ~20 items"', 'powers of two'],
        pitfalls: ['Right-shifting a negative number — arithmetic shift keeps the sign bit and loops forever in a naive counter; use unsigned shift or mask.',
                   'Assuming 32 bits in Python, where ints are arbitrary precision.'],
        practice: ['Single Number (LC 136)', 'Number of 1 Bits (LC 191)', 'Counting Bits (LC 338)', 'Sum of Two Integers (LC 371)', 'Reverse Bits (LC 190)'],
        children: [
          {
            label: 'XOR Tricks & Single Number', glyph: '⊕', difficulty: 'medium', source: 'neetcode', tags: ['pattern'],
complexity: { time: 'O(n).', space: 'O(1).',
  derivation: 'XOR is associative and self-inverse, so one linear pass cancels every pair regardless of order.' },
            picture: 'Everyone pairs off and vanishes; whoever is left standing is the answer.',
            hooks: ['**a ^ a = 0 and a ^ 0 = a.** Those two identities solve the whole family: duplicates annihilate, the unique value survives.',
                    '**Two unique values? Split by a differing bit.** XOR everything to get `a^b`, take its lowest set bit, and partition the array on that bit — now each half has one unique.'],
            core: 'XOR is addition without carry, making it associative, commutative and self-inverse. That makes it the natural tool for cancelling duplicates and for finding a missing element against a known range.',
            signals: ['"appears once, others twice"', '"missing number"', '"two numbers appear once"'],
            pitfalls: ['Reaching for XOR when duplicates appear three times — that needs bit-counting mod 3, not XOR.'],
            practice: ['Single Number (LC 136)', 'Single Number II (LC 137)', 'Single Number III (LC 260)', 'Missing Number (LC 268)']
          },
          {
            label: 'Bitmask Enumeration', glyph: '🎚️', difficulty: 'hard', source: 'algomonster', tags: ['pattern', 'rare'],
complexity: { time: 'O(2^n) subsets, or O(2^n * n) if each is scanned; O(3^n) over all submask pairs.', space: 'O(2^n) for a DP table over masks.',
  derivation: 'There are 2^n subsets of n items, and the odometer visits each mask exactly once.' },
            picture: 'A binary odometer from 0 to 2^n − 1, each reading naming one subset.',
            hooks: ['**Loop `mask` from 0 to (1<<n)−1 and every subset appears exactly once.** Bit i set means item i is chosen.',
                    '**n ≤ ~20 in the constraints is the signal.** 2^20 is a million — fine. 2^30 is not.'],
            core: 'Encoding a subset as an integer makes the set the DP state, which is what enables bitmask DP over permutations and assignments (travelling salesman, task assignment).',
            signals: ['"n ≤ 20"', '"assign n tasks to n people"', '"visit every city once"', 'subset-sum over small n'],
            pitfalls: ['Iterating submasks incorrectly — the idiom is `for (s = mask; s; s = (s-1) & mask)`.'],
            practice: ['Subsets (LC 78)', 'Partition to K Equal Sum Subsets (LC 698)', 'Shortest Path Visiting All Nodes (LC 847)']
          }
        ]
      },
      {
        label: 'Math & Number Theory', glyph: '🔢', difficulty: 'medium', source: 'neetcode',
complexity: { time: 'Usually O(log n) or O(sqrt n) rather than O(n).', space: 'O(1), or O(n) for a sieve table.',
  derivation: 'Divisors pair around the square root, and halving the exponent or the operand gives the logarithmic cases.' },
        tags: ['pattern'],
        picture: 'A small toolbox of number facts that turn brute-force loops into one-liners.',
        hooks: ['**Overflow and precision are the real interview traps**, not the maths. Use long, compare with division instead of multiplication, and never test floats with `==`.',
                '**Know the four:** GCD by Euclid, primes by sieve, exponentiation by squaring, and modular arithmetic for "answer mod 1e9+7".'],
        core: 'Number-theory problems reward recognising a closed form or a bounded search space instead of iterating. The recurring insight is that divisors pair up around the square root, which is why so many loops stop at √n.',
        signals: ['"answer modulo 1e9+7"', '"is it a prime"', '"gcd/lcm"', '"x to the power n"', '"happy number"/digit manipulation'],
        pitfalls: ['Integer overflow in the intermediate product before the modulo.',
                   'Checking divisors up to n instead of √n.'],
        practice: ['Pow(x, n) (LC 50)', 'Count Primes (LC 204)', 'Happy Number (LC 202)', 'Excel Sheet Column Number (LC 171)'],
        children: [
          {
            label: 'GCD, LCM & Modular Arithmetic', glyph: '➗', difficulty: 'medium', source: 'foundations', tags: ['fundamental'],
complexity: { time: 'O(log min(a, b)) for gcd.', space: 'O(1) iteratively.',
  derivation: 'Each Euclid step replaces the pair with (b, a mod b), which shrinks at least as fast as Fibonacci, giving log steps.' },
            picture: 'Euclid swapping a rectangle for its remainder until nothing is left over.',
            hooks: ['**gcd(a,b) = gcd(b, a mod b)** — three lines, O(log min(a,b)). And **lcm(a,b) = a / gcd(a,b) * b** — divide *first* or you overflow.',
                    '**Take the modulo at every step, not at the end.** `(a*b) % m` needs `((a%m) * (b%m)) % m` to stay in range.'],
            core: 'Euclid works because any common divisor of a and b also divides their remainder, so the pair shrinks fast without factorising. Modular arithmetic distributes over addition and multiplication, which is what makes step-wise reduction valid.',
            signals: ['"reduce the fraction"', '"answer mod 1e9+7"', '"cycle length"/"repeating pattern"'],
            pitfalls: ['`a * b / gcd` overflowing before the division.',
                       'Negative results from `%` in C++/Java — normalise with `((x % m) + m) % m`.'],
            practice: ['Greatest Common Divisor of Strings (LC 1071)', 'Fraction to Recurring Decimal (LC 166)', 'Water and Jug Problem (LC 365)']
          },
          {
            label: 'Primes & the Sieve', glyph: '🕸️', difficulty: 'medium', source: 'foundations', tags: ['fundamental'],
complexity: { time: 'O(n log log n) for all primes to n; O(sqrt n) for one primality test.', space: 'O(n) bits for the sieve.',
  derivation: 'Each composite is crossed off once per distinct prime factor, and that sum converges to n log log n.' },
            picture: 'Crossing out every second number, then every third, until only primes remain uncrossed.',
            hooks: ['**One prime: trial divide to √n. All primes up to n: sieve.** Choosing trial division inside a loop over n is the classic complexity mistake.',
                    '**Start the inner loop at i*i** — smaller multiples were already crossed off by smaller primes.'],
            core: 'The Sieve of Eratosthenes is O(n log log n) because each composite is crossed off once per distinct prime factor. Trial division is O(√n) per number, which is better only for a single query.',
            signals: ['"count the primes below n"', '"prime factorisation"', '"smallest prime factor"'],
            pitfalls: ['Sieving with a list of booleans sized n when only √n is needed for a single primality test.'],
            practice: ['Count Primes (LC 204)', 'Ugly Number II (LC 264)', 'Perfect Squares (LC 279)']
          },
          {
            label: 'Fast Power & Overflow', glyph: '⚡', difficulty: 'medium', source: 'foundations', tags: ['fundamental', 'trap'],
complexity: { time: 'O(log n).', space: 'O(1) iteratively, O(log n) recursively.',
  derivation: 'Squaring removes one bit of the exponent per step, so the loop runs once per bit of n.' },
            trap: true,
            picture: 'Squaring your way up instead of multiplying one step at a time.',
            hooks: ['**Exponentiation by squaring: halve the exponent, square the base.** O(log n) instead of O(n) — and it is the same trick behind matrix-power Fibonacci.',
                    '**The overflow traps:** `(l+r)/2` on large ints, `a*b` before the modulo, and `Math.abs(Integer.MIN_VALUE)` returning itself.'],
            core: 'x^n = (x^(n/2))^2 for even n, and x·x^(n−1) for odd, so the exponent loses a bit each step. Recognising the same halving structure over matrices generalises it to linear recurrences.',
            signals: ['"x to the power n"', '"n-th Fibonacci for huge n"', '"modular exponentiation"'],
            pitfalls: ['Negative exponents — invert the base and negate n, watching for MIN_VALUE.',
                       'Recursing instead of iterating and blowing the stack for huge n.'],
            practice: ['Pow(x, n) (LC 50)', 'Super Pow (LC 372)', 'Divide Two Integers (LC 29)']
          }
        ]
      }
    ],
    'Room 6 · Execution': [
      {
        label: 'The Signal Table', glyph: '🗺️', difficulty: 'medium', source: 'algomonster',
complexity: { time: 'Not applicable — this is a lookup card, not an algorithm.', space: 'One index card.',
  derivation: 'The value is retrieval latency: the target is naming the pattern in under two seconds.' },
        tags: ['meta', 'must-know', 'high-frequency'],
        technique: 'dual-coding',
        picture: 'One laminated card: left column what they say, right column what you reach for.',
        hooks: ['**This is the inverted index of the whole tab.** Every other box asks "what are this pattern\'s signals?"; this one asks the interview question — "I heard X, what do I reach for?"',
                '**Drill it in the direction you will be asked.** Cover the right column, read a phrase, name the pattern in under two seconds. That is the only retrieval direction that matters in the room.'],
        core: '| If the question says… | Reach for | Because |\n|---|---|---|\n| "sorted" / "rotated" / "in O(log n)" | Binary Search | order lets you discard half |\n| "top K" / "K closest" / "K most frequent" | Heap (size K) | only the K-boundary matters |\n| "substring" / "subarray" (contiguous) | Sliding Window | window summary updates in O(1) |\n| "subsequence" (skipping allowed) | DP | pick-or-skip with overlap |\n| "how many ways" / "count paths" | DP | overlapping subproblems |\n| "minimum steps" / equal edge cost | BFS | ring order = shortest first |\n| "cheapest" / weighted edges | Dijkstra | heap-ordered frontier |\n| "prerequisite" / "build order" | Topological Sort | DAG ordering, cycle = impossible |\n| "connected" / "same group" as edges arrive | Union-Find | online connectivity |\n| "next greater" / "next warmer" | Monotonic Stack | answer pops out amortised O(1) |\n| "parentheses" / "undo" / "nesting" | Stack | LIFO by definition |\n| "prefix" / "autocomplete" / "dictionary" | Trie | cost is word length, not corpus size |\n| "all combinations / permutations / subsets" | Backtracking | choose · explore · un-choose |\n| "sum of range" / many range queries | Prefix Sums | range = difference of two prefixes |\n| "range query WITH updates" | Segment Tree / BIT | log n per query and per update |\n| "two sum" / "seen before" / "frequency" | Hash Map | memory of the past in O(1) |\n| "values are 1..n" + "no extra space" | Cyclic Sort | the array IS the hash table |\n| "median of a stream" | Two Heaps | split at the median |\n| "merge K sorted…" | K-Way Merge heap | one candidate per list |\n| "design a class with these methods" | Data Structure Design | bolt primitives to hit each method\'s target |\n| "intervals" / "meetings" / "rooms" | Sort by start, then sweep | one pass after sorting |\n| "maximum subarray" | Kadane (greedy) | extend or restart at each index |\n| "palindrome" | Two Pointers / DP | verify from ends, or count cuts |\n| "single number" / "appears once" | XOR | pairs cancel |\n| "at most / exactly K distinct" | Variable window + counts | validity check in O(1) |',
        signals: ['The first ninety seconds of any coding interview', 'When you have read the problem twice and still have no pattern'],
        pitfalls: ['Memorising the table without having solved problems behind each row — the phrase triggers the name but not the implementation.',
                   'Forcing a match. If nothing fits, say so and reason from the input shape instead of guessing a pattern.'],
        practice: ['Cover the right column and drill all 25 rows in under a minute.',
                   'For each row you cannot immediately implement, open that pattern box and mark it honestly.']
      }
    ]
  },

  /* A whole new room. */
  branches: [
    {
      id: 'design',
      label: 'Room 7 · Design & Composition',
      glyph: '🧰',
      picture: 'A workshop bench: no new tools, just clamps for bolting two existing tools together.',
      acronym: 'Read the method signatures first',
      story: 'You read the required methods, name the complexity target for each, then bolt the primitives together until every target is met.',
      technique: 'chunking',
      topics: [
        {
          label: 'Range Query Structures', glyph: '📊', difficulty: 'hard', source: 'algomonster',
complexity: { time: 'O(1) query and O(n) update for prefix sums; O(log n) for both with a tree.', space: 'O(n), or O(4n) for a segment tree array.',
  derivation: 'A range decomposes into O(log n) precomputed nested intervals, so neither query nor update touches more than a path.' },
          tags: ['design', 'structure'],
          picture: 'A pyramid of pre-computed totals: each level answers a wider range in one look.',
          hooks: ['**Static data ⇒ prefix sums. Data that changes ⇒ segment tree or BIT.** That single fork is the whole decision, and prefix sums are the answer far more often than people expect.',
                  '**Both give O(log n) query AND O(log n) update** — that is the trade you are buying with the extra complexity.'],
          core: 'Prefix sums answer ranges in O(1) but cost O(n) per update. Tree-shaped structures store partial aggregates over nested intervals so a range decomposes into O(log n) precomputed pieces, keeping updates cheap too.',
          signals: ['"range sum/min/max with updates"', '"count smaller elements to the right"', '"k-th order statistic online"'],
          pitfalls: ['Building a segment tree when the array never changes — prefix sums are simpler and faster.',
                     'Off-by-one between 1-indexed BIT internals and 0-indexed input.'],
          practice: ['Range Sum Query - Mutable (LC 307)', 'Count of Smaller Numbers After Self (LC 315)', 'My Calendar III (LC 732)'],
          children: [
            {
              label: 'Fenwick Tree (BIT)', glyph: '🌴', difficulty: 'hard', source: 'algomonster', tags: ['structure', 'rare'],
complexity: { time: 'O(log n) per prefix query and per point update.', space: 'O(n).',
  derivation: 'Each index covers a block the size of its lowest set bit, so clearing or adding that bit walks at most log n blocks.' },
              picture: 'A ladder where each rung covers a power-of-two block, so you climb by clearing one bit at a time.',
              hooks: ['**Twenty lines, and the whole thing is `i += i & -i` going up and `i -= i & -i` coming down.** That idiom is the entire data structure.',
                      '**Prefer it over a segment tree for plain prefix sums** — far less code, same O(log n), and much harder to get wrong under time pressure.'],
              core: 'Each index stores the aggregate of a block whose length is its lowest set bit, so any prefix decomposes into O(log n) disjoint blocks. It handles prefix-style aggregates (sums, counts) but not arbitrary ones like range-min.',
              signals: ['"prefix sum with point updates"', '"count inversions"', '"count smaller to the right"'],
              pitfalls: ['Using it for range minimum — BIT cannot do non-invertible aggregates; that needs a segment tree.'],
              practice: ['Range Sum Query - Mutable (LC 307)', 'Count of Smaller Numbers After Self (LC 315)', 'Reverse Pairs (LC 493)']
            }
          ]
        }
      ]
    }
  ],

  links: {
    'Segment Tree': [
      { to: 'Prefix Sums & Difference Arrays', why: 'Prefix sums are the static version; a segment tree is the upgrade once values change.' },
      { to: 'Line Sweep', why: 'Both turn a range problem into nested intervals or events instead of a scan.' }
    ],
    'Divide and Conquer': [
      { to: 'DP Foundations: State & Transition', why: 'Both split into subproblems; DP is the case where the splits repeat and can be cached.' }
    ],
    'Huffman Coding & Decoding': [
      { to: 'Heaps & Top-K', why: 'The build loop is repeatedly popping the two smallest nodes from a min-heap.' },
      { to: 'Tries (Prefix Trees)', why: 'The resulting code table is a binary trie read root-to-leaf.' },
      { to: 'The Exchange Argument', why: 'The greedy merge is only correct because of that exchange proof.' }
    ],
    'Simulation & API Implementation': [
      { to: 'Big-O & Amortised Cost', why: 'These are graded on bookkeeping, so state the cost of each operation explicitly.' },
      { to: 'Testing & Self-Debugging', why: 'Simulation bugs are off-by-one and ordering bugs, which only dry-running catches.' },
      { to: 'Data Structure Design', why: 'Both start by reading the required methods and their complexity targets.' }
    ],
    'Merge Sort: Divide and Merge': [
      { to: 'Divide and Conquer', why: 'The canonical instance of split, solve, combine.' },
      { to: 'K-Way Merge', why: 'The merge step generalises from two sorted runs to k using a heap.' }
    ],
    'Counting, Bucket & Radix Sort': [
      { to: 'Frequency & Counting', why: 'Both replace comparisons with an index into a bounded key range.' }
    ],
    'Sorting Problem Buckets': [
      { to: 'Intervals', why: 'Sorting by start is the single most common reason to sort at all.' },
      { to: 'Greedy', why: 'Sorting is usually what makes the greedy choice visible and provable.' }
    ],
    'Sliding Window': [
      { to: 'Two Pointers', why: 'A window IS two pointers with a rule about what must hold between them.' },
      { to: 'Prefix Sums & Difference Arrays', why: 'Both answer range questions; windows when the range moves, prefixes when it is arbitrary.' },
      { to: 'Stacks & Monotonic Stack', why: 'Sliding window maximum needs a monotonic deque — the window alone cannot track the max.' },
      { to: 'Variable Window with Counts', why: 'The general form: this is the grow-right/shrink-left loop with a validity counter.' }
    ],
    'Two Pointers': [
      { to: 'Sorting & Custom Comparators', why: 'Opposite-direction pointers are only valid on sorted input, so sorting is the usual precondition.' },
      { to: 'Linked Lists', why: 'Fast and slow pointers are the same idea applied to a structure with no indices.' }
    ],
    'Prefix Sums & Difference Arrays': [
      { to: 'Arrays & Hashing', why: 'Counting subarrays needs a hash map of previously seen prefix values.' },
      { to: 'Line Sweep', why: 'A difference array is a sweep in disguise: +1 at start, -1 at end, then accumulate.' },
      { to: 'Range Query Structures', why: 'Prefix sums are the static case; when the data changes you graduate to a tree.' }
    ],
    'Intervals': [
      { to: 'Sorting & Custom Comparators', why: 'Almost every interval solution opens by sorting on start or end.' },
      { to: 'Greedy', why: 'Non-overlapping selection is the classic exchange argument — take the earliest finisher.' }
    ],
    'Binary Search': [
      { to: 'Sorting & Custom Comparators', why: 'Sorting is what manufactures the monotonic order binary search needs.' },
      { to: 'Heaps & Top-K', why: 'Both exploit order, but a heap only promises the extreme while search needs the whole ordering.' }
    ],
    'Heaps & Top-K': [
      { to: 'Sorting & Custom Comparators', why: 'A heap is the cheaper answer when you need the best K rather than all n in order.' }
    ],
    'Backtracking': [
      { to: 'DP Foundations: State & Transition', why: 'Same decision tree; DP applies when those branches overlap and can be memoised.' },
      { to: 'Trees & Traversal', why: 'Backtracking is DFS over an implicit tree you generate rather than one handed to you.' }
    ],
    'BFS & Shortest Path (Unweighted)': [
      { to: 'Dijkstra & Weighted Paths', why: 'Dijkstra is this algorithm with the queue swapped for a min-heap once edges have weight.' },
      { to: 'Graph Representation & Traversal', why: 'BFS needs the adjacency structure and visited set defined there.' },
      { to: 'Level-Order & BFS on Trees', why: 'A tree is a graph with no cycles, so level-order is BFS without the visited set.' }
    ],
    'Dijkstra & Weighted Paths': [
      { to: 'Heaps & Top-K', why: 'The priority queue that orders the frontier by cost is exactly this heap.' }
    ],
    'Topological Sort': [
      { to: 'Graph Representation & Traversal', why: 'It is a traversal with in-degree bookkeeping layered on top.' },
      { to: 'DP Foundations: State & Transition', why: 'DP on a DAG needs a topological order so subproblems are solved before their dependents.' }
    ],
    'Union-Find (DSU)': [
      { to: 'Minimum Spanning Tree', why: 'Kruskal is just sorted edges plus this structure to reject cycles.' },
      { to: 'Graph Representation & Traversal', why: 'DSU answers connectivity as edges arrive; DFS answers it for a graph you already hold.' }
    ],
    'Greedy': [
      { to: 'DP Foundations: State & Transition', why: 'The fallback when no exchange argument holds — greedy without a proof is a guess.' },
      { to: 'Intervals', why: 'Interval scheduling is where the greedy choice is provably safe.' },
      { to: 'The Exchange Argument', why: 'The proof obligation that decides whether greedy is legal here at all.' }
    ],
    'DP Foundations: State & Transition': [
      { to: 'Backtracking', why: 'Write the brute-force recursion first; DP is that recursion plus a memo.' },
      { to: 'Big-O & Amortised Cost', why: 'DP complexity is states times transition cost, so you must be able to count states.' }
    ],
    'Tries (Prefix Trees)': [
      { to: 'Backtracking', why: 'Word Search II prunes the DFS using the trie — the pairing that makes it tractable.' },
      { to: 'Trees & Traversal', why: 'A trie is a tree whose edges are characters rather than child pointers.' }
    ],
    'Trees & Traversal': [
      { to: 'Binary Search Trees', why: 'A BST is this structure plus an ordering invariant, which is what makes in-order sorted.' },
      { to: 'Graph Representation & Traversal', why: 'Trees are the acyclic special case, which is why no visited set is needed.' },
      { to: 'Serialize & Reconstruct', why: 'Traversal order is exactly what encodes and rebuilds the shape.' }
    ],
    'Common Traps': [
      { to: 'Big-O & Amortised Cost', why: 'Most traps here are complexity mistakes rather than logic mistakes.' },
      { to: 'Validation With Bounds', why: 'The local-check BST bug is the single most common wrong answer in the tree family.' },
      { to: 'Pruning & Duplicate Handling', why: 'Forgetting to un-choose, or to skip equal siblings, is the classic backtracking trap.' }
    ],
    'Data Structure Design': [
      { to: 'Heaps & Top-K', why: 'The heap is the running-best bolt you reach for when a method must return the extreme.' },
      { to: 'Linked Lists', why: 'O(1) reordering needs a doubly linked list; no other primitive offers it.' },
      { to: 'Tries (Prefix Trees)', why: 'Autocomplete and word-dictionary designs are trie problems wearing a class interface.' },
      { to: 'Range Query Structures', why: 'When a required method is a range aggregate, the bolt is a tree rather than a map.' }
    ],
    'Hash Map + Doubly Linked List': [
      { to: 'Linked Lists', why: 'The O(1) splice depends on the previous pointer this topic explains.' },
      { to: 'Arrays & Hashing', why: 'The map half supplies the O(1) address-of that makes the splice reachable.' },
      { to: 'Dummy-Head Rewiring', why: 'Sentinel head and tail nodes remove the edge cases when evicting or promoting.' }
    ],
    'Array + Index Map': [
      { to: 'Arrays & Hashing', why: 'The value-to-index map is what turns deletion into an O(1) swap.' },
      { to: 'Prefix-Index Maps', why: 'Same instinct: store where you saw it, not merely that you saw it.' }
    ],
    'Augmented Stack': [
      { to: 'Stacks & Monotonic Stack', why: 'Both cache an answer alongside the frame instead of rescanning the stack.' }
    ],
    'Versioned Entries + Binary Search': [
      { to: 'Binary Search', why: 'The read is a predecessor search over the per-key history.' },
      { to: 'Rotated & Boundary Variants', why: 'You need the floor-boundary template, not the exact-match one.' }
    ],
    'Time-Window Deque': [
      { to: 'Sliding Window', why: 'Identical loop, with time on the axis instead of array index.' },
      { to: 'Fixed-Size Window', why: 'Bucketing by second turns the unbounded stream into a fixed-width window.' }
    ],
    'Lazy Iterator & Flattening': [
      { to: 'Stacks & Monotonic Stack', why: 'The stack of un-opened containers is what defers the work.' },
      { to: 'Trees & Traversal', why: 'A BST iterator is an in-order traversal paused between steps.' }
    ],
    'Heap + Lazy Deletion': [
      { to: 'Heaps & Top-K', why: 'Same heap; the addition is tolerating stale entries because heaps cannot delete from the middle.' },
      { to: 'Two Heaps (Running Median)', why: 'The other way to keep a running statistic when entries change.' }
    ],
    'Cyclic Sort & Index-as-Hash': [
      { to: 'Arrays & Hashing', why: 'The same lookup, except the array index replaces the hash map and costs no space.' },
      { to: 'Two Pointers', why: 'Both achieve O(1) space by rearranging the input in place.' }
    ],
    'String Building & Parsing': [
      { to: 'Arrays & Hashing', why: 'Character counting for anagrams and windows starts here.' },
      { to: 'Common Traps', why: 'Quadratic concatenation is one of the recurring complexity traps.' },
      { to: 'Stacks & Monotonic Stack', why: 'Nested parsing — brackets, decode string, calculators — is stack work.' }
    ],
    'Serialize & Reconstruct': [
      { to: 'Trees & Traversal', why: 'Pre-order plus null markers is the traversal that preserves shape.' },
      { to: 'Level-Order & BFS on Trees', why: 'The BFS encoding is the common alternative to the pre-order one.' }
    ],
    'Bit Manipulation': [
      { to: 'DP Foundations: State & Transition', why: 'A bitmask is how a set becomes a DP state you can index.' },
      { to: 'Math & Number Theory', why: 'Both are arithmetic tricks that replace loops with closed forms.' }
    ],
    'Math & Number Theory': [
      { to: 'Big-O & Amortised Cost', why: 'The whole point is recognising the sqrt-n or log-n bound instead of looping to n.' },
      { to: 'Binary Search', why: 'Exponentiation by squaring halves the exponent the same way search halves the range.' }
    ],
    'Range Query Structures': [
      { to: 'Prefix Sums & Difference Arrays', why: 'The simpler answer whenever the underlying data never changes.' },
      { to: 'Intervals', why: 'Overlap counting and calendar booking are range queries with updates.' }
    ],
    'The Signal Table': [
      { to: 'Common Traps', why: 'Recognising the pattern is worthless if you then hit a known trap implementing it.' },
      { to: 'The First Five Minutes', why: 'This is the lookup you run during the opening, right after restating the problem.' },
      { to: 'Complexity Narration & Trade-offs', why: 'Naming the pattern gives you its complexity to state out loud immediately.' }
    ]
  }
};
