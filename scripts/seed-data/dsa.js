'use strict';
/**
 * DSA & Algorithms map.
 * Structure follows the NeetCode roadmap and the AlgoMonster pattern curriculum,
 * regrouped into six "rooms" so no branch exceeds the ~7-item chunking limit.
 * The organising principle is signal -> pattern, not data structure -> problems,
 * because the interview skill being tested is selection, not execution.
 */
module.exports = {
  tab: 'dsa',
  prefix: 'DSA',
  root: {
    label: 'DSA & Algorithms',
    subtitle: 'Six rooms. Walk them in order.',
    glyph: '🧩',
    picture: 'A six-room workshop; each room holds one family of tools and you always enter from the left.',
    acronym: 'Scan · Search · Recurse · Traverse · Optimise · Perform · Compose',
    body: [
      '## Memory Hooks',
      '',
      '- **Seven rooms, one verb each** — 1 **Scan** (linear), 2 **Search** (ordered), 3 **Recurse** (structures), 4 **Traverse** (graphs), 5 **Optimise** (DP, greedy, bits, maths), 6 **Perform** (interview execution), 7 **Compose** (design). Rooms 1-5 and 7 hold the material; room 6 is how you deliver it, so you can step into it any time.',
      '- **The one question** — before any code: *what does the input shape let me throw away?* Sorted lets you throw away half. Contiguous lets you throw away the left edge. A visited set lets you throw away repeats. Values in 1..n let you throw away the hash map. Every pattern in here is an answer to that question.',
      '- **Start at the Signal Table** — Room 6 holds a single card mapping what the interviewer *says* to what you reach for. It is the inverted index of this whole tab, and it is the only lookup direction that matters under pressure.',
      '',
      '## Core Idea',
      '',
      'Interviews do not test whether you can implement a sliding window. They test whether you can *recognise* that this is a sliding window problem in the first ninety seconds. So this map is organised by recognition signal, not by data structure.',
      '',
      '## How To Use This Tab',
      '',
      '1. Drill **The Signal Table** (Room 6) first and keep coming back to it. Phrase on the left, pattern on the right, under two seconds.',
      '2. Then walk one room at a time, in order. Do not jump to DP because it feels impressive.',
      '3. For each topic: read the hooks, hit **Cover & Recall**, and say the mechanism out loud from memory before revealing.',
      '4. Mark the colour honestly. Yellow means "right but slow" — that is still a gap.',
      '5. Room 7 (**Compose**) is the one most people skip and most on-sites ask: every "design a class with these methods" problem is two primitives bolted together. Learn the seven bolts.',
      '6. Once a week, hit **Drill** for an interleaved set. Recognition only trains under interleaving.',
      ''
    ].join('\n')
  },

  branches: [
    /* ------------------------------------------------------------ ROOM 1 */
    {
      id: 'linear',
      label: 'Room 1 · Linear Scans',
      glyph: '➡️',
      picture: 'A conveyor belt: you may walk along it, but you may never walk back to the start.',
      acronym: 'Sorted? Contiguous? Seen-before?',
      story: 'You walk the belt with one hand (hash), then two hands (two pointers), then a stretchy frame (window), then a running tally (prefix), then you tidy the overlapping boxes (intervals).',
      technique: 'chunking',
      topics: [
        {
          label: 'Big-O & Amortised Cost',
          glyph: '📈',
          picture: 'A price tag on every line of code; the loop multiplies the tag, the hash lookup is free.',
          difficulty: 'easy', source: 'foundations', tags: ['complexity', 'must-know'],
          hooks: [
            '**Read the loops, not the code** — nesting depth is the exponent. One loop n, loop inside loop n², halving loop log n.',
            '**Amortised ≠ average** — a dynamic array resize is O(n) once every n pushes, so each push *charges* O(1). Say "amortised" out loud in the interview; it signals you know why.'
          ],
          core: 'Complexity is a statement about growth rate as input grows without bound, not about speed on your laptop. Constants and lower-order terms are dropped because they stop mattering at scale — but they matter enormously in production, which is the follow-up question interviewers love.',
          signals: ['Always — state complexity before you write the code, not after'],
          pitfalls: [
            'Forgetting the space cost of the recursion stack: a DFS on a skewed tree is O(n) space, not O(1).',
            'Quoting O(1) for hash operations without noting worst-case O(n) on adversarial collisions.'
          ],
          practice: ['State time AND space for every solution you write this week, before running it.']
        },
        {
          label: 'Arrays & Hashing',
          glyph: '🗂️',
          picture: 'A coat-check counter: hand over a value, get back where you last saw it, instantly.',
          difficulty: 'easy', source: 'neetcode', tags: ['fundamental', 'high-frequency'],
          hooks: [
            '**Hash = memory of the past** — the moment a problem says "have I seen this before / what index was it at / how many times", you are holding a hash map.',
            '**Trade space for a pass** — a hash map turns a nested O(n²) scan into one O(n) walk. That trade is the single most common optimisation in the whole interview.'
          ],
          core: 'A hash map buys you O(1) lookup of anything you have already walked past, which collapses "compare every pair" into "compare each item against everything before it, in constant time".',
          signals: ['"two sum" / pair with target', '"duplicate" / "anagram" / "frequency"', '"seen before"', '"group by"'],
          pitfalls: [
            'Mutating the key object after insertion.',
            'Counting with a map when the alphabet is fixed and small — an array of 26 is faster and cleaner.'
          ],
          practice: ['Two Sum', 'Group Anagrams', 'Top K Frequent Elements', 'Longest Consecutive Sequence']
        },
        {
          label: 'Two Pointers',
          glyph: '👉👈',
          picture: 'Two fingers walking toward each other along a sorted ruler, squeezing out the answer.',
          difficulty: 'easy', source: 'algomonster', tags: ['pattern', 'high-frequency'],
          hooks: [
            '**Only works on order** — opposite-direction two pointers requires sorted (or palindromic) input, because each move must *provably* change the answer in one direction.',
            '**Same-direction = read/write** — the slow pointer is where you write, the fast pointer is what you read. That is the whole in-place removal family.'
          ],
          core: 'When the input has order, moving one pointer strictly increases the candidate and moving the other strictly decreases it. That monotonicity means you never need to revisit a pair, so O(n²) pair enumeration collapses to O(n).',
          signals: ['sorted array + target sum', '"palindrome"', '"remove/dedupe in place"', 'container/trapping problems'],
          pitfalls: [
            'Using opposite-direction pointers on unsorted data — the monotonicity argument silently fails.',
            'Off-by-one on the `while (l < r)` vs `l <= r` boundary.'
          ],
          practice: ['Valid Palindrome', 'Two Sum II', '3Sum', 'Container With Most Water', 'Trapping Rain Water']
        },
        {
          label: 'Sliding Window',
          glyph: '🪟',
          picture: 'A stretchy picture frame sliding along the belt: it grows on the right, snaps in from the left.',
          difficulty: 'medium', source: 'neetcode', tags: ['pattern', 'high-frequency'],
          hooks: [
            '**Grow right, shrink left** — always. Right pointer adds; while the window is invalid, left pointer removes. Every sliding window you will ever write is that one loop.',
            '**Contiguity is the tell** — the word *substring* or *subarray* means contiguous, which means window. The word *subsequence* means skipping is allowed, which means DP.'
          ],
          core: 'A window keeps a running summary of a contiguous range so extending or contracting it is O(1) instead of recomputing the range in O(k). Total work is O(n) because each pointer only ever moves forward.',
          signals: ['"longest/shortest substring such that..."', '"subarray of size k"', '"at most K distinct"'],
          pitfalls: [
            'Shrinking with `if` instead of `while` — the window can need several contractions in one step.',
            'Forgetting to update the answer at the right moment (after shrinking for min-windows, before shrinking for max-windows).'
          ],
          practice: ['Longest Substring Without Repeating Characters', 'Minimum Window Substring', 'Longest Repeating Character Replacement', 'Sliding Window Maximum']
        },
        {
          label: 'Prefix Sums & Difference Arrays',
          glyph: '🧮',
          picture: 'A running receipt total; any range costs one subtraction of two receipts.',
          difficulty: 'medium', source: 'algomonster', tags: ['pattern'],
          hooks: [
            '**Range = difference of two prefixes** — sum(i..j) is prefix[j+1] − prefix[i]. That one identity is the entire technique.',
            '**Prefix + hash = subarray counting** — "how many subarrays sum to k" becomes "how many earlier prefixes equal current − k". This is the trick people miss.'
          ],
          core: 'Precomputing cumulative totals turns every range query from O(n) into O(1), at the cost of one O(n) build. The difference-array inverse does the same for range *updates*.',
          signals: ['"sum of subarray"', '"count subarrays equal to k"', 'many range queries on static data', '2D "sum of submatrix"'],
          pitfalls: [
            'Off-by-one in the prefix offset — always build prefix of length n+1 with prefix[0]=0.',
            'Forgetting to seed the hash map with {0: 1} in the counting variant.'
          ],
          practice: ['Subarray Sum Equals K', 'Range Sum Query 2D', 'Product of Array Except Self']
        },
        {
          label: 'Intervals',
          glyph: '📏',
          picture: 'Sticky notes on a calendar; sort by start, then glue any two that touch.',
          difficulty: 'medium', source: 'neetcode', tags: ['pattern'],
          hooks: [
            '**Sort by start, then one pass** — 90% of interval problems open with that line. If merging fails, try sorting by *end* (that is the greedy scheduling variant).',
            '**Overlap test** — two intervals overlap iff `a.start <= b.end && b.start <= a.end`. Memorise it; deriving it under pressure wastes a minute.'
          ],
          core: 'Sorting imposes the order that makes a single sweep sufficient: once sorted by start, any interval can only overlap with the one currently open, so you never look backwards.',
          signals: ['meetings/rooms/calendars', '"merge"/"insert"/"non-overlapping"'],
          pitfalls: ['Deciding whether touching endpoints [1,2] and [2,3] count as overlapping — ask the interviewer.'],
          practice: ['Merge Intervals', 'Insert Interval', 'Non-overlapping Intervals', 'Meeting Rooms II']
        }
      ]
    },

    /* ------------------------------------------------------------ ROOM 2 */
    {
      id: 'ordered',
      label: 'Room 2 · Ordered Search',
      glyph: '🔍',
      picture: 'A library where every shelf is sorted; you never read a shelf, you bisect it.',
      acronym: 'Halve it, heap it, or stack it',
      story: 'You bisect the shelf (binary search), keep only the best K on a small trolley (heap), and leave a trail of still-unanswered books (monotonic stack).',
      technique: 'method-of-loci',
      topics: [
        {
          label: 'Binary Search',
          glyph: '✂️',
          picture: 'Tearing a phone book in half, again and again, never reading a page you do not need.',
          difficulty: 'easy', source: 'algomonster', tags: ['pattern', 'must-know', 'high-frequency'],
          hooks: [
            '**It is not about sorted arrays, it is about monotonic predicates** — if you can write an `isOk(x)` that is false-false-false-true-true-true, you can binary search it even with no array in sight.',
            '**Find the boundary, not the value** — write every binary search as "leftmost x where isOk(x)". One template kills the whole family and eliminates off-by-one panic.'
          ],
          core: 'Each comparison discards half the remaining candidates, giving O(log n). The requirement is not sortedness per se but that the answer space is monotonic with respect to your check.',
          signals: ['"sorted"/"rotated sorted"', '"in O(log n)"', '"minimum capacity/speed such that..."', 'answer is a number in a known range'],
          pitfalls: [
            '`mid = (l + r) / 2` overflowing in fixed-width languages — use `l + (r - l) / 2`.',
            'Infinite loop from a boundary update that does not shrink the range.'
          ],
          practice: ['Binary Search', 'Search in Rotated Sorted Array', 'Find Minimum in Rotated Sorted Array', 'Koko Eating Bananas', 'Median of Two Sorted Arrays'],
          children: [
            {
              label: 'Binary Search on Answer',
              glyph: '🎚️',
              picture: 'A dial you turn: too slow, too slow, too slow — just fast enough. Stop there.',
              difficulty: 'hard', source: 'algomonster', tags: ['pattern', 'underrated'],
              hooks: ['**The array is imaginary** — you binary search the *answer range* (1..max) and the check is a simulation. Recognising this converts a lot of "hard" problems into medium ones.'],
              core: 'When a problem asks for the minimum/maximum value that satisfies a feasibility condition, and feasibility is monotonic in that value, binary search the value itself and write feasibility as a linear scan.',
              signals: ['"minimum largest..."', '"maximum minimum..."', '"least capacity/days/speed to..."'],
              pitfalls: ['Getting the monotonic direction backwards — sanity-check with the two extreme values first.'],
              practice: ['Capacity To Ship Packages Within D Days', 'Split Array Largest Sum', 'Minimize Max Distance to Gas Station']
            }
          ]
        },
        {
          label: 'Sorting & Custom Comparators',
          glyph: '🔤',
          picture: 'A librarian who will sort by any rule you can state in one sentence.',
          difficulty: 'easy', source: 'foundations', tags: ['fundamental'],
          hooks: [
            '**Sorting is a preprocessing step, not an answer** — it costs O(n log n) and buys you order. Always ask what the order buys before paying for it.',
            '**Stability matters** — when you sort by a second key, stability is what preserves the first. Know whether your language default is stable (Python/Java objects yes, C++ `sort` no).'
          ],
          core: 'Comparison sorts bottom out at O(n log n); counting/radix sorts beat that by exploiting a bounded key range. Most interview value comes from writing the right comparator, not the right sort.',
          signals: ['"k-th largest"', '"sort by X then Y"', 'anything where order unlocks a single pass'],
          pitfalls: ['Non-transitive comparators cause undefined behaviour or crashes, not just wrong answers.'],
          practice: ['Sort Colors', 'Largest Number', 'Custom Sort String']
        },
        {
          label: 'Heaps & Top-K',
          glyph: '⛰️',
          picture: 'A small trolley that only ever holds the best K books; a worse one falls off the back.',
          difficulty: 'medium', source: 'neetcode', tags: ['pattern', 'high-frequency'],
          hooks: [
            '**Top-K uses the opposite heap** — for the K *largest*, keep a *min*-heap of size K so the worst survivor is always on top and cheap to evict. Getting this backwards is the classic slip.',
            '**Heap = "best so far" with cheap replacement** — O(log k) push/pop, O(1) peek. Never sort the whole array when you only need K.'
          ],
          core: 'A binary heap maintains the min (or max) at the root with O(log n) inserts and removals, giving O(n log k) for top-K instead of O(n log n) for a full sort — a real win when k is small and n is huge.',
          signals: ['"top K"/"K closest"/"K most frequent"', '"median of a stream"', 'merging K sorted lists'],
          pitfalls: [
            'Heapifying the whole array when a bounded heap of size K would do.',
            'Forgetting that Python `heapq` is a min-heap — negate values for max behaviour.'
          ],
          practice: ['Kth Largest Element in an Array', 'K Closest Points to Origin', 'Merge K Sorted Lists', 'Find Median from Data Stream'],
          children: [
            {
              label: 'Two Heaps (Running Median)',
              glyph: '⚖️',
              picture: 'Two buckets kept level: small numbers left, big numbers right, median at the lip.',
              difficulty: 'hard', source: 'algomonster', tags: ['pattern'],
              hooks: ['**Max-heap of the low half, min-heap of the high half** — rebalance so sizes differ by at most one, and the median is at one or both tops.'],
              core: 'Splitting the stream at the median lets both halves stay heaps, so insertion is O(log n) and the median is O(1) — no re-sorting the stream.',
              signals: ['"median of a data stream"', '"sliding window median"'],
              pitfalls: ['Forgetting to rebalance after every insert, which lets the tops drift off the true median.'],
              practice: ['Find Median from Data Stream', 'Sliding Window Median']
            }
          ]
        },
        {
          label: 'Stacks & Monotonic Stack',
          glyph: '🥞',
          picture: 'A stack of plates where you refuse to put a bigger plate on a smaller one — so you pop until you can.',
          difficulty: 'medium', source: 'algomonster', tags: ['pattern', 'underrated'],
          hooks: [
            '**"Next greater / next smaller" ⇒ monotonic stack.** No exceptions worth remembering. The stack holds indices still waiting for their answer.',
            '**What you pop is what you answer** — the moment an element is popped, the current element is its answer. That reframing makes the code write itself.'
          ],
          core: 'Keeping the stack sorted means each element is pushed once and popped once, so an apparently O(n²) "look right until you find something bigger" becomes amortised O(n).',
          signals: ['"next greater element"', '"warmer temperature"', '"largest rectangle in histogram"', 'valid parentheses'],
          pitfalls: [
            'Storing values instead of indices when the answer needs a distance.',
            'Forgetting to drain the leftover stack after the main loop.'
          ],
          practice: ['Valid Parentheses', 'Daily Temperatures', 'Next Greater Element II', 'Largest Rectangle in Histogram', 'Min Stack']
        }
      ]
    },

    /* ------------------------------------------------------------ ROOM 3 */
    {
      id: 'structures',
      label: 'Room 3 · Recursive Structures',
      glyph: '🌳',
      picture: 'A tree house: every branch is itself a smaller tree house with the same rules.',
      acronym: 'Same shape, smaller input',
      story: 'You climb the pointer-chain (linked list), reach the tree house (trees), find the sorted room (BST), the spelling room (trie), and the room where you try every door and undo (backtracking).',
      technique: 'story-linking',
      topics: [
        {
          label: 'Linked Lists',
          glyph: '⛓️',
          picture: 'A paper chain; you can only see the next link, and cutting one loses everything after it.',
          difficulty: 'easy', source: 'neetcode', tags: ['fundamental', 'high-frequency'],
          hooks: [
            '**Dummy head kills edge cases** — allocate a fake node in front, and deleting or inserting at the head stops being a special case. Free correctness.',
            '**Fast & slow pointers** — one hops two, one hops one. Meets in a cycle, lands on the middle, or finds the n-th from the end in one pass.'
          ],
          core: 'Linked lists trade O(1) random access for O(1) splice. Nearly every problem is pointer bookkeeping: hold the previous node, or you cannot rewire anything.',
          signals: ['"reverse"/"reorder"/"detect cycle"', '"middle of the list"', 'merge two sorted lists'],
          pitfalls: [
            'Losing the rest of the list by reassigning `next` before saving it.',
            'Not handling a null head or a single-node list.'
          ],
          practice: ['Reverse Linked List', 'Linked List Cycle', 'Merge Two Sorted Lists', 'Remove Nth Node From End', 'LRU Cache']
        },
        {
          label: 'Trees & Traversal',
          glyph: '🌲',
          picture: 'A family tree you can read three ways: name-first, name-middle, name-last.',
          difficulty: 'medium', source: 'neetcode', tags: ['fundamental', 'high-frequency'],
          hooks: [
            '**Pre / In / Post = when you touch the parent** — before children, between them, after them. Post-order is the one that lets a child report upward, which is why every "compute something from below" problem is post-order.',
            '**Return-value recursion** — decide what one node returns to its parent and the code is four lines. Most tree problems are "what does a subtree need to report?"'
          ],
          core: 'Trees are recursion made visible: each node poses the same problem on a strictly smaller input. DFS explores depth (call stack), BFS explores breadth (queue) and gives you levels.',
          signals: ['"depth"/"path"/"level order"/"balanced"/"lowest common ancestor"'],
          pitfalls: [
            'Recursing without a null base case.',
            'Using global mutable state when a return value would do — it breaks when the interviewer asks for a second call.'
          ],
          practice: ['Invert Binary Tree', 'Maximum Depth', 'Diameter of Binary Tree', 'Binary Tree Level Order Traversal', 'Lowest Common Ancestor', 'Serialize and Deserialize Binary Tree']
        },
        {
          label: 'Binary Search Trees',
          glyph: '🎋',
          picture: 'A tree where every left branch whispers "smaller" and every right branch "bigger".',
          difficulty: 'medium', source: 'neetcode', tags: ['fundamental'],
          hooks: [
            '**In-order traversal of a BST is sorted** — that single fact answers validation, k-th smallest, and range queries.',
            '**Validate with bounds, not with parents** — pass (min, max) down. Checking only `left < node < right` locally is the classic wrong answer.'
          ],
          core: 'The BST invariant makes search O(height). Balanced that is O(log n); degenerate it is O(n), which is exactly why balanced trees (AVL, red-black) and B-trees exist — and why database indexes use B-trees.',
          signals: ['"BST"', '"k-th smallest"', '"validate"', '"insert/delete into BST"'],
          pitfalls: ['Forgetting that duplicates need a stated convention.', 'Assuming balance without being told.'],
          practice: ['Validate BST', 'Kth Smallest Element in a BST', 'Lowest Common Ancestor of a BST']
        },
        {
          label: 'Tries (Prefix Trees)',
          glyph: '🔠',
          picture: 'A hotel where every corridor spells a prefix and every door is one more letter.',
          difficulty: 'medium', source: 'neetcode', tags: ['structure'],
          hooks: [
            '**Prefix, autocomplete, dictionary ⇒ trie.** The word "prefix" in the prompt is the whole signal.',
            '**Cost is word length, not dictionary size** — lookup is O(L) regardless of how many words you stored. That is the pitch to the interviewer.'
          ],
          core: 'A trie shares storage for common prefixes, turning prefix queries into a walk down the tree. It trades memory (a node per character) for prefix-time independence from dictionary size.',
          signals: ['"autocomplete"/"prefix"/"dictionary"/"word search on a board"'],
          pitfalls: ['Forgetting the end-of-word flag, which makes "app" match when only "apple" was inserted.'],
          practice: ['Implement Trie', 'Design Add and Search Words', 'Word Search II']
        },
        {
          label: 'Backtracking',
          glyph: '🚪',
          picture: 'A maze where you chalk the path behind you and rub it out as you retreat.',
          difficulty: 'medium', source: 'algomonster', tags: ['pattern', 'high-frequency'],
          hooks: [
            '**Choose, explore, un-choose** — three lines around the recursive call. If you forget the un-choose, state leaks into sibling branches and you get baffling duplicates.',
            '**Prune early or die** — the difference between passing and TLE is almost always a constraint check *before* recursing, not after.'
          ],
          core: 'Backtracking is DFS over a decision tree, building a partial candidate and abandoning branches that cannot extend to a solution. Complexity is the size of the search tree, so pruning is the only real optimisation.',
          signals: ['"all combinations/permutations/subsets"', '"generate every valid..."', '"N-Queens"/"sudoku"'],
          pitfalls: [
            'Appending the mutable partial list instead of a copy — every result ends up identical.',
            'Duplicate results when the input has repeats: sort first, then skip equal siblings.'
          ],
          practice: ['Subsets', 'Permutations', 'Combination Sum', 'Word Search', 'N-Queens']
        }
      ]
    },

    /* ------------------------------------------------------------ ROOM 4 */
    {
      id: 'graphs',
      label: 'Room 4 · Graphs',
      glyph: '🕸️',
      picture: 'A subway map: stations, tunnels, and a rule that you never re-ride a tunnel you already took.',
      acronym: 'Visited set or infinite loop',
      story: 'You flood the map level by level (BFS), you dive down one line to its end (DFS), you find which stations share a network (union-find), you order the construction works (topo sort), and you price the fastest route (Dijkstra).',
      technique: 'dual-coding',
      topics: [
        {
          label: 'Graph Representation & Traversal',
          glyph: '🗺️',
          picture: 'An address book of stations, each listing only its direct neighbours.',
          difficulty: 'medium', source: 'neetcode', tags: ['fundamental', 'must-know'],
          hooks: [
            '**Adjacency list unless dense** — a map from node to neighbour list. Matrices only when the graph is dense or you need O(1) edge lookup.',
            '**A grid is a graph** — cells are nodes, the four directions are edges. Half of "matrix" problems are graph problems in disguise.'
          ],
          core: 'Every graph algorithm is a traversal plus bookkeeping. The visited set is not an optimisation, it is what makes termination possible on cyclic graphs.',
          signals: ['"islands"/"regions"/"connected"', 'grid flood-fill', 'anything with dependencies'],
          pitfalls: ['Marking visited on dequeue instead of enqueue in BFS — nodes get queued many times.'],
          practice: ['Number of Islands', 'Clone Graph', 'Pacific Atlantic Water Flow']
        },
        {
          label: 'BFS & Shortest Path (Unweighted)',
          glyph: '🌊',
          picture: 'Ink dropped in water: it reaches everything one ring at a time, so the first arrival is the shortest.',
          difficulty: 'medium', source: 'neetcode', tags: ['pattern', 'high-frequency'],
          hooks: [
            '**First time you reach a node by BFS is the shortest path** — because you expand in ring order. That is the entire proof, and it only holds when all edges cost the same.',
            '**Level-by-level = process the queue length you had at the top of the loop.** That snapshot is how you count steps.'
          ],
          core: 'BFS explores in order of distance, so it answers "fewest steps" on unweighted graphs. Weighted edges break the ring order — that is where Dijkstra begins.',
          signals: ['"minimum number of steps/moves"', '"shortest path" with equal edge cost', '"rotting oranges"/"word ladder"'],
          pitfalls: ['Using DFS for shortest path on an unweighted graph — it finds *a* path, not the shortest.'],
          practice: ['Rotting Oranges', 'Word Ladder', '01 Matrix']
        },
        {
          label: 'Topological Sort',
          glyph: '📋',
          picture: 'A build schedule: you cannot pour the roof before the walls, and a cycle means the plan is impossible.',
          difficulty: 'medium', source: 'algomonster', tags: ['pattern'],
          hooks: [
            '**"Prerequisite" / "order of tasks" ⇒ topo sort.** Kahn: repeatedly take a node with in-degree zero.',
            '**Cycle detection is free** — if you emit fewer than n nodes, a cycle exists. That is how "Course Schedule" is answered.'
          ],
          core: 'A topological order exists iff the graph is a DAG. Kahn peels off zero-in-degree nodes; DFS produces the reverse post-order. Both are O(V+E).',
          signals: ['"course schedule"/"build order"/"dependency"', '"is it possible to finish"'],
          pitfalls: ['Building the edge direction backwards — write down "A must come before B ⇒ edge A→B" explicitly.'],
          practice: ['Course Schedule', 'Course Schedule II', 'Alien Dictionary']
        },
        {
          label: 'Union-Find (DSU)',
          glyph: '🔗',
          picture: 'Clubs merging: everyone points at their club president, and presidents merge with a handshake.',
          difficulty: 'medium', source: 'algomonster', tags: ['structure', 'underrated'],
          hooks: [
            '**Union-find answers "same group?" as edges arrive** — it is the online counterpart to a one-shot DFS.',
            '**Path compression + union by rank ⇒ effectively O(1).** Say "inverse Ackermann, effectively constant" and move on.'
          ],
          core: 'DSU maintains disjoint sets under merge and membership queries. It shines when connectivity is built incrementally, where re-running DFS after each edge would be O(E·V).',
          signals: ['"number of connected components"', '"redundant connection"', '"accounts merge"', 'Kruskal MST'],
          pitfalls: ['Skipping path compression, which quietly degrades to O(n) per find on adversarial inputs.'],
          practice: ['Number of Connected Components', 'Redundant Connection', 'Accounts Merge']
        },
        {
          label: 'Dijkstra & Weighted Paths',
          glyph: '💰',
          picture: 'A toll-road map where you always drive the cheapest unexplored road next.',
          difficulty: 'hard', source: 'neetcode', tags: ['pattern'],
          hooks: [
            '**Dijkstra = BFS with a priority queue** — replace the FIFO queue with a min-heap keyed on cost. That is literally the only structural change.',
            '**Negative edges break it** — a cheap edge discovered late can undercut a finalised node. Negative weights mean Bellman-Ford.'
          ],
          core: 'Greedily finalising the cheapest unvisited node is correct only when extending a path can never make it cheaper — i.e. non-negative weights. O((V+E) log V) with a binary heap.',
          signals: ['"cheapest"/"fastest" with varying edge cost', '"network delay time"', 'flights with weights'],
          pitfalls: ['Not skipping stale heap entries — check whether the popped distance is worse than the recorded one.'],
          practice: ['Network Delay Time', 'Cheapest Flights Within K Stops', 'Path With Minimum Effort']
        },
        {
          label: 'Minimum Spanning Tree',
          glyph: '🌉',
          picture: 'Wiring every house with the least cable, and never closing a loop.',
          difficulty: 'hard', source: 'algomonster', tags: ['pattern', 'rare'],
          hooks: ['**Kruskal = sort edges + union-find; Prim = Dijkstra-shaped growth from one node.** Kruskal for sparse edge lists, Prim for dense graphs.'],
          core: 'An MST connects all nodes with minimum total edge weight and no cycles. Both classic algorithms are greedy, justified by the cut property.',
          signals: ['"connect all points at minimum cost"', '"minimum cost to connect all cities"'],
          pitfalls: ['Forgetting that MST is undirected — directed minimum spanning arborescence is a different (rarely asked) problem.'],
          practice: ['Min Cost to Connect All Points', 'Connecting Cities With Minimum Cost']
        }
      ]
    },

    /* ------------------------------------------------------------ ROOM 5 */
    {
      id: 'optimise',
      label: 'Room 5 · Optimisation',
      glyph: '🧠',
      picture: 'A notebook of answers you already worked out, so you never solve the same subproblem twice.',
      acronym: 'State, transition, base case',
      story: 'You write down what you already solved (memoisation), then fill the table bottom-up (tabulation), then discover some problems need no table at all because greed happens to work.',
      technique: 'elaborative-interrogation',
      topics: [
        {
          label: 'DP Foundations: State & Transition',
          glyph: '📓',
          picture: 'A notebook: the page number is the state, the sentence on it is the transition.',
          difficulty: 'medium', source: 'algomonster', tags: ['pattern', 'must-know', 'high-frequency'],
          hooks: [
            '**Three questions, in order** — (1) What is the *state*, i.e. the smallest set of variables that fully describes a subproblem? (2) What is the *transition*, i.e. how does a state depend on smaller ones? (3) What are the *base cases*? If you cannot name the state, do not write code.',
            '**Recursion + memo first, table second** — get the top-down version right, then convert. Trying to write the table directly is how people lose twenty minutes.'
          ],
          core: 'DP applies when a problem has optimal substructure (the best answer is built from best answers to subproblems) and overlapping subproblems (the same subproblem recurs). Memoisation removes the repetition; the complexity becomes states × transition cost.',
          signals: ['"how many ways"', '"minimum/maximum cost to..."', '"can you reach/partition..."', 'brute force is exponential with repeats'],
          pitfalls: [
            'Memoising on an incomplete state — if two different situations map to one key, answers get corrupted.',
            'Reaching for DP when the subproblems do not actually overlap (that is plain DFS).'
          ],
          practice: ['Climbing Stairs', 'House Robber', 'Coin Change', 'Longest Increasing Subsequence'],
          children: [
            {
              label: 'Knapsack Family',
              glyph: '🎒',
              picture: 'A rucksack with a weight limit and a pile of loot: take it or leave it.',
              difficulty: 'hard', source: 'algomonster', tags: ['pattern'],
              hooks: ['**0/1 vs unbounded = loop direction.** Iterate capacity *descending* for 0/1 (each item once), *ascending* for unbounded (reuse allowed). One line separates them.'],
              core: 'State is (index, remaining capacity); transition is max(skip, take). Subset-sum, partition-equal-sum and coin-change are all this recurrence wearing different clothes.',
              signals: ['"can we pick items summing to..."', '"partition into equal halves"', '"fewest coins"'],
              pitfalls: ['Using the 1D rolling array with the wrong loop direction, silently turning 0/1 into unbounded.'],
              practice: ['Partition Equal Subset Sum', 'Coin Change II', 'Target Sum']
            },
            {
              label: 'Grid & Two-Sequence DP',
              glyph: '🔲',
              picture: 'A spreadsheet where each cell only looks up and to the left.',
              difficulty: 'hard', source: 'neetcode', tags: ['pattern'],
              hooks: ['**Two strings ⇒ 2D table indexed by both lengths.** Edit distance, LCS and regex matching are the same skeleton with different transitions.'],
              core: 'When the state needs two independent positions, the table is 2D and each cell depends on a small constant set of neighbours — usually up, left, and diagonal.',
              signals: ['"longest common subsequence"', '"edit distance"', '"unique paths"', 'string-vs-pattern matching'],
              pitfalls: ['Getting the base row/column wrong — write out the empty-string cases before filling anything.'],
              practice: ['Unique Paths', 'Longest Common Subsequence', 'Edit Distance', 'Regular Expression Matching']
            }
          ]
        },
        {
          label: 'Greedy',
          glyph: '🐇',
          picture: 'A hare that always takes the nearest carrot — and is sometimes, provably, right.',
          difficulty: 'medium', source: 'neetcode', tags: ['pattern'],
          hooks: [
            '**Greedy needs a proof, DP does not** — if you cannot argue an exchange argument ("swapping to the greedy choice never hurts"), use DP.',
            '**Kadane is the greedy you must know cold** — at each index, extend the running sum or restart from here.'
          ],
          core: 'Greedy makes the locally optimal choice and never reconsiders. It is correct only when the greedy-choice property holds; otherwise it produces confidently wrong answers, which is worse than slow ones.',
          signals: ['"maximum subarray"', '"jump game"', '"minimum number of X to cover Y"', 'scheduling by earliest end time'],
          pitfalls: ['Assuming greedy works because it passes the sample case — say out loud why the exchange argument holds.'],
          practice: ['Maximum Subarray', 'Jump Game', 'Gas Station', 'Partition Labels']
        }
      ]
    },

    /* ------------------------------------------------------------ ROOM 6 */
    {
      id: 'execute',
      label: 'Room 6 · Execution',
      glyph: '🎙️',
      picture: 'A glass box: the interviewer scores what you say, not what you think.',
      acronym: 'Clarify · Plan · Narrate · Test',
      story: 'You restate the problem, name the pattern before coding, narrate the trade-off, then walk your own test case and find your own bug.',
      technique: 'feynman',
      topics: [
        {
          label: 'The First Five Minutes',
          glyph: '⏱️',
          picture: 'A pilot reading the pre-flight checklist out loud before touching a single switch.',
          difficulty: 'easy', source: 'execution', tags: ['meta', 'must-know'],
          hooks: [
            '**Restate, constrain, example, then pattern** — restate the problem in your words, ask for input size and edge constraints, run one tiny example by hand, *then* name the pattern you plan to use.',
            '**Never code in silence for more than ~30 seconds.** Silence reads as being stuck even when you are not.'
          ],
          core: 'Interviewers grade signal, not just the final code. The opening is where you demonstrate requirement-gathering, which is the same skill they are hiring for in production.',
          signals: ['Every single interview'],
          pitfalls: ['Jumping straight to code and discovering a misread requirement at minute twenty.'],
          practice: ['Rehearse the opening script on three problems this week; time yourself at under four minutes.']
        },
        {
          label: 'Complexity Narration & Trade-offs',
          glyph: '⚖️',
          picture: 'Two price tags held up side by side before you pick a lane.',
          difficulty: 'easy', source: 'execution', tags: ['meta'],
          hooks: ['**Always offer the brute force first, priced.** "The naive scan is O(n²) time, O(1) space; I can trade O(n) space for O(n) time with a hash map." That single sentence is a hiring signal.'],
          core: 'Naming a baseline and then improving it demonstrates deliberate engineering rather than a memorised solution. It also gives you a working answer on the board if you run out of time.',
          signals: ['Every problem, before and after coding'],
          pitfalls: ['Stating only the optimal solution — you lose the chance to show the reasoning that got there.'],
          practice: ['For each solved problem, write one sentence of the form "I traded X for Y because Z."']
        },
        {
          label: 'Testing & Self-Debugging',
          glyph: '🧪',
          picture: 'Walking your own code with a pencil, playing the role of the machine.',
          difficulty: 'easy', source: 'execution', tags: ['meta'],
          hooks: [
            '**Three tests, always** — the happy path, the empty/single input, and the adversarial one (duplicates, negatives, all-same, overflow).',
            '**Find your own bug** — spotting and fixing your own error scores higher than never having one pointed out.'
          ],
          core: 'Dry-running is where correctness is actually established in an interview, since you usually cannot execute. It is also the cheapest place to catch off-by-one errors.',
          signals: ['After the code is written, before you say "done"'],
          pitfalls: ['Declaring completion and letting the interviewer find the null-input crash.'],
          practice: ['On every problem, list edge cases *before* coding and check them off after.']
        },
        {
          label: 'Common Traps',
          glyph: '⚠️',
          trap: true,
          picture: 'A red-flagged minefield map: the same six mines blow up the same candidates every week.',
          difficulty: 'medium', source: 'execution', tags: ['trap', 'must-know'],
          hooks: [
            '**The recurring six** — integer overflow on mid; off-by-one on inclusive/exclusive bounds; mutating a collection while iterating it; shallow-copying a partial result in backtracking; forgetting the visited set; assuming input is sorted when nobody said so.'
          ],
          core: 'The same small set of mistakes accounts for most failed on-sites. Making them visually distinct here is deliberate — the isolation effect means a flagged oddity is recalled far more reliably than a bullet in a list.',
          signals: ['Check this node before every mock interview'],
          pitfalls: ['Reading this list once and assuming it is now internalised — it needs the same spaced review as everything else.'],
          practice: ['Before each mock, read this node aloud. Track which trap you actually hit.']
        }
      ]
    }
  ]
};
