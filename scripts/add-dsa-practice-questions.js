'use strict';
/**
 * Adds markdown-backed practice checklists to DSA topics.
 * Existing Practice Questions sections are left untouched so checked state survives.
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const fm = require('../server/frontmatter');
const store = require('../server/store');
const review = require('../server/review');

const ROOT = store.ROOT;
const dirty = new Set(execSync('git diff --name-only', { cwd: ROOT, encoding: 'utf8' })
  .split(/\r?\n/)
  .filter(Boolean)
  .filter((name) => name.startsWith('content/dsa/')));

const problems = {
  'Arrays & Hashing': [
    ['Core', 'Two Sum', 'https://leetcode.com/problems/two-sum/'],
    ['Core', 'Contains Duplicate', 'https://leetcode.com/problems/contains-duplicate/'],
    ['Core', 'Valid Anagram', 'https://leetcode.com/problems/valid-anagram/'],
    ['Core', 'Group Anagrams', 'https://leetcode.com/problems/group-anagrams/'],
    ['Core', 'Product of Array Except Self', 'https://leetcode.com/problems/product-of-array-except-self/'],
    ['Core', 'Top K Frequent Elements', 'https://leetcode.com/problems/top-k-frequent-elements/'],
    ['Stretch', 'Longest Consecutive Sequence', 'https://leetcode.com/problems/longest-consecutive-sequence/']
  ],
  'Frequency & Counting': [
    ['Core', 'Valid Anagram', 'https://leetcode.com/problems/valid-anagram/'],
    ['Core', 'Find All Anagrams in a String', 'https://leetcode.com/problems/find-all-anagrams-in-a-string/'],
    ['Core', 'Permutation in String', 'https://leetcode.com/problems/permutation-in-string/'],
    ['Core', 'Ransom Note', 'https://leetcode.com/problems/ransom-note/'],
    ['Stretch', 'Sort Characters By Frequency', 'https://leetcode.com/problems/sort-characters-by-frequency/']
  ],
  'Prefix-Index Maps': [
    ['Core', 'Subarray Sum Equals K', 'https://leetcode.com/problems/subarray-sum-equals-k/'],
    ['Core', 'Contiguous Array', 'https://leetcode.com/problems/contiguous-array/'],
    ['Core', 'Continuous Subarray Sum', 'https://leetcode.com/problems/continuous-subarray-sum/'],
    ['Core', 'Binary Subarrays With Sum', 'https://leetcode.com/problems/binary-subarrays-with-sum/'],
    ['Stretch', 'Count Number of Nice Subarrays', 'https://leetcode.com/problems/count-number-of-nice-subarrays/']
  ],
  'Two Pointers': [
    ['Warm-up', 'Valid Palindrome', 'https://leetcode.com/problems/valid-palindrome/'],
    ['Core', 'Two Sum II - Input Array Is Sorted', 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/'],
    ['Core', '3Sum', 'https://leetcode.com/problems/3sum/'],
    ['Core', 'Container With Most Water', 'https://leetcode.com/problems/container-with-most-water/'],
    ['Stretch', 'Trapping Rain Water', 'https://leetcode.com/problems/trapping-rain-water/'],
    ['Stretch', '4Sum', 'https://leetcode.com/problems/4sum/']
  ],
  'Fast & Slow Pointers': [
    ['Core', 'Linked List Cycle', 'https://leetcode.com/problems/linked-list-cycle/'],
    ['Core', 'Linked List Cycle II', 'https://leetcode.com/problems/linked-list-cycle-ii/'],
    ['Core', 'Middle of the Linked List', 'https://leetcode.com/problems/middle-of-the-linked-list/'],
    ['Core', 'Happy Number', 'https://leetcode.com/problems/happy-number/'],
    ['Stretch', 'Find the Duplicate Number', 'https://leetcode.com/problems/find-the-duplicate-number/']
  ],
  'Opposite-End Squeeze': [
    ['Core', 'Two Sum II - Input Array Is Sorted', 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/'],
    ['Core', 'Valid Palindrome', 'https://leetcode.com/problems/valid-palindrome/'],
    ['Core', 'Container With Most Water', 'https://leetcode.com/problems/container-with-most-water/'],
    ['Stretch', 'Trapping Rain Water', 'https://leetcode.com/problems/trapping-rain-water/']
  ],
  'Sliding Window': [
    ['Warm-up', 'Best Time to Buy and Sell Stock', 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/'],
    ['Core', 'Longest Substring Without Repeating Characters', 'https://leetcode.com/problems/longest-substring-without-repeating-characters/'],
    ['Core', 'Longest Repeating Character Replacement', 'https://leetcode.com/problems/longest-repeating-character-replacement/'],
    ['Core', 'Permutation in String', 'https://leetcode.com/problems/permutation-in-string/'],
    ['Stretch', 'Minimum Window Substring', 'https://leetcode.com/problems/minimum-window-substring/'],
    ['Stretch', 'Sliding Window Maximum', 'https://leetcode.com/problems/sliding-window-maximum/']
  ],
  'Fixed-Size Window': [
    ['Core', 'Maximum Average Subarray I', 'https://leetcode.com/problems/maximum-average-subarray-i/'],
    ['Core', 'Find All Anagrams in a String', 'https://leetcode.com/problems/find-all-anagrams-in-a-string/'],
    ['Core', 'Permutation in String', 'https://leetcode.com/problems/permutation-in-string/'],
    ['Stretch', 'Sliding Window Maximum', 'https://leetcode.com/problems/sliding-window-maximum/']
  ],
  'Variable Window with Counts': [
    ['Core', 'Longest Substring Without Repeating Characters', 'https://leetcode.com/problems/longest-substring-without-repeating-characters/'],
    ['Core', 'Longest Repeating Character Replacement', 'https://leetcode.com/problems/longest-repeating-character-replacement/'],
    ['Core', 'Fruit Into Baskets', 'https://leetcode.com/problems/fruit-into-baskets/'],
    ['Core', 'Max Consecutive Ones III', 'https://leetcode.com/problems/max-consecutive-ones-iii/'],
    ['Stretch', 'Minimum Window Substring', 'https://leetcode.com/problems/minimum-window-substring/']
  ],
  'Prefix Sums & Difference Arrays': [
    ['Core', 'Range Sum Query - Immutable', 'https://leetcode.com/problems/range-sum-query-immutable/'],
    ['Core', 'Subarray Sum Equals K', 'https://leetcode.com/problems/subarray-sum-equals-k/'],
    ['Core', 'Product of Array Except Self', 'https://leetcode.com/problems/product-of-array-except-self/'],
    ['Stretch', 'Range Sum Query 2D - Immutable', 'https://leetcode.com/problems/range-sum-query-2d-immutable/'],
    ['Stretch', 'Corporate Flight Bookings', 'https://leetcode.com/problems/corporate-flight-bookings/']
  ],
  'Intervals': [
    ['Core', 'Merge Intervals', 'https://leetcode.com/problems/merge-intervals/'],
    ['Core', 'Insert Interval', 'https://leetcode.com/problems/insert-interval/'],
    ['Core', 'Non-overlapping Intervals', 'https://leetcode.com/problems/non-overlapping-intervals/'],
    ['Core', 'Meeting Rooms II', 'https://leetcode.com/problems/meeting-rooms-ii/'],
    ['Stretch', 'Minimum Number of Arrows to Burst Balloons', 'https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/']
  ],
  'Line Sweep': [
    ['Core', 'Meeting Rooms II', 'https://leetcode.com/problems/meeting-rooms-ii/'],
    ['Core', 'Car Pooling', 'https://leetcode.com/problems/car-pooling/'],
    ['Core', 'My Calendar I', 'https://leetcode.com/problems/my-calendar-i/'],
    ['Stretch', 'The Skyline Problem', 'https://leetcode.com/problems/the-skyline-problem/']
  ],
  'Segment Tree': [
    ['Core', 'Range Sum Query - Mutable', 'https://leetcode.com/problems/range-sum-query-mutable/'],
    ['Core', 'Count of Smaller Numbers After Self', 'https://leetcode.com/problems/count-of-smaller-numbers-after-self/'],
    ['Stretch', 'My Calendar III', 'https://leetcode.com/problems/my-calendar-iii/']
  ],
  'Binary Search': [
    ['Warm-up', 'Binary Search', 'https://leetcode.com/problems/binary-search/'],
    ['Core', 'Search Insert Position', 'https://leetcode.com/problems/search-insert-position/'],
    ['Core', 'First Bad Version', 'https://leetcode.com/problems/first-bad-version/'],
    ['Core', 'Find First and Last Position of Element in Sorted Array', 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/'],
    ['Stretch', 'Median of Two Sorted Arrays', 'https://leetcode.com/problems/median-of-two-sorted-arrays/']
  ],
  'Binary Search on Answer': [
    ['Core', 'Koko Eating Bananas', 'https://leetcode.com/problems/koko-eating-bananas/'],
    ['Core', 'Capacity To Ship Packages Within D Days', 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/'],
    ['Core', 'Split Array Largest Sum', 'https://leetcode.com/problems/split-array-largest-sum/'],
    ['Stretch', 'Minimize Max Distance to Gas Station', 'https://leetcode.com/problems/minimize-max-distance-to-gas-station/']
  ],
  'Rotated & Boundary Variants': [
    ['Core', 'Search in Rotated Sorted Array', 'https://leetcode.com/problems/search-in-rotated-sorted-array/'],
    ['Core', 'Find Minimum in Rotated Sorted Array', 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/'],
    ['Core', 'Search a 2D Matrix', 'https://leetcode.com/problems/search-a-2d-matrix/'],
    ['Stretch', 'Find Peak Element', 'https://leetcode.com/problems/find-peak-element/']
  ],
  'Sorting & Custom Comparators': [
    ['Core', 'Sort Colors', 'https://leetcode.com/problems/sort-colors/'],
    ['Core', 'Merge Intervals', 'https://leetcode.com/problems/merge-intervals/'],
    ['Core', 'Largest Number', 'https://leetcode.com/problems/largest-number/'],
    ['Stretch', 'Queue Reconstruction by Height', 'https://leetcode.com/problems/queue-reconstruction-by-height/']
  ],
  'Heaps & Top-K': [
    ['Core', 'Kth Largest Element in an Array', 'https://leetcode.com/problems/kth-largest-element-in-an-array/'],
    ['Core', 'Top K Frequent Elements', 'https://leetcode.com/problems/top-k-frequent-elements/'],
    ['Core', 'K Closest Points to Origin', 'https://leetcode.com/problems/k-closest-points-to-origin/'],
    ['Stretch', 'Task Scheduler', 'https://leetcode.com/problems/task-scheduler/'],
    ['Stretch', 'Find Median from Data Stream', 'https://leetcode.com/problems/find-median-from-data-stream/']
  ],
  'Two Heaps (Running Median)': [
    ['Core', 'Find Median from Data Stream', 'https://leetcode.com/problems/find-median-from-data-stream/'],
    ['Core', 'Sliding Window Median', 'https://leetcode.com/problems/sliding-window-median/'],
    ['Stretch', 'IPO', 'https://leetcode.com/problems/ipo/']
  ],
  'K-Way Merge': [
    ['Core', 'Merge k Sorted Lists', 'https://leetcode.com/problems/merge-k-sorted-lists/'],
    ['Core', 'Kth Smallest Element in a Sorted Matrix', 'https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/'],
    ['Stretch', 'Find K Pairs with Smallest Sums', 'https://leetcode.com/problems/find-k-pairs-with-smallest-sums/']
  ],
  'Stacks & Monotonic Stack': [
    ['Warm-up', 'Valid Parentheses', 'https://leetcode.com/problems/valid-parentheses/'],
    ['Core', 'Min Stack', 'https://leetcode.com/problems/min-stack/'],
    ['Core', 'Daily Temperatures', 'https://leetcode.com/problems/daily-temperatures/'],
    ['Core', 'Evaluate Reverse Polish Notation', 'https://leetcode.com/problems/evaluate-reverse-polish-notation/'],
    ['Stretch', 'Largest Rectangle in Histogram', 'https://leetcode.com/problems/largest-rectangle-in-histogram/']
  ],
  'Histogram & Rectangle Family': [
    ['Core', 'Largest Rectangle in Histogram', 'https://leetcode.com/problems/largest-rectangle-in-histogram/'],
    ['Core', 'Maximal Rectangle', 'https://leetcode.com/problems/maximal-rectangle/'],
    ['Stretch', 'Trapping Rain Water', 'https://leetcode.com/problems/trapping-rain-water/']
  ],
  'Data Structure Design': [
    ['Core', 'LRU Cache', 'https://leetcode.com/problems/lru-cache/'],
    ['Core', 'Design Add and Search Words Data Structure', 'https://leetcode.com/problems/design-add-and-search-words-data-structure/'],
    ['Core', 'Implement Trie (Prefix Tree)', 'https://leetcode.com/problems/implement-trie-prefix-tree/'],
    ['Stretch', 'Time Based Key-Value Store', 'https://leetcode.com/problems/time-based-key-value-store/']
  ],
  'Linked Lists': [
    ['Warm-up', 'Reverse Linked List', 'https://leetcode.com/problems/reverse-linked-list/'],
    ['Core', 'Merge Two Sorted Lists', 'https://leetcode.com/problems/merge-two-sorted-lists/'],
    ['Core', 'Reorder List', 'https://leetcode.com/problems/reorder-list/'],
    ['Core', 'Remove Nth Node From End of List', 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/'],
    ['Stretch', 'Copy List with Random Pointer', 'https://leetcode.com/problems/copy-list-with-random-pointer/']
  ],
  'Dummy-Head Rewiring': [
    ['Core', 'Merge Two Sorted Lists', 'https://leetcode.com/problems/merge-two-sorted-lists/'],
    ['Core', 'Remove Nth Node From End of List', 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/'],
    ['Core', 'Swap Nodes in Pairs', 'https://leetcode.com/problems/swap-nodes-in-pairs/'],
    ['Stretch', 'Reverse Nodes in k-Group', 'https://leetcode.com/problems/reverse-nodes-in-k-group/']
  ],
  'Trees & Traversal': [
    ['Warm-up', 'Invert Binary Tree', 'https://leetcode.com/problems/invert-binary-tree/'],
    ['Core', 'Maximum Depth of Binary Tree', 'https://leetcode.com/problems/maximum-depth-of-binary-tree/'],
    ['Core', 'Diameter of Binary Tree', 'https://leetcode.com/problems/diameter-of-binary-tree/'],
    ['Core', 'Same Tree', 'https://leetcode.com/problems/same-tree/'],
    ['Core', 'Subtree of Another Tree', 'https://leetcode.com/problems/subtree-of-another-tree/']
  ],
  'Post-Order Reporting': [
    ['Core', 'Diameter of Binary Tree', 'https://leetcode.com/problems/diameter-of-binary-tree/'],
    ['Core', 'Balanced Binary Tree', 'https://leetcode.com/problems/balanced-binary-tree/'],
    ['Core', 'Binary Tree Maximum Path Sum', 'https://leetcode.com/problems/binary-tree-maximum-path-sum/'],
    ['Stretch', 'Serialize and Deserialize Binary Tree', 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/']
  ],
  'Level-Order & BFS on Trees': [
    ['Core', 'Binary Tree Level Order Traversal', 'https://leetcode.com/problems/binary-tree-level-order-traversal/'],
    ['Core', 'Binary Tree Right Side View', 'https://leetcode.com/problems/binary-tree-right-side-view/'],
    ['Core', 'Average of Levels in Binary Tree', 'https://leetcode.com/problems/average-of-levels-in-binary-tree/'],
    ['Stretch', 'Populating Next Right Pointers in Each Node', 'https://leetcode.com/problems/populating-next-right-pointers-in-each-node/']
  ],
  'Binary Search Trees': [
    ['Core', 'Validate Binary Search Tree', 'https://leetcode.com/problems/validate-binary-search-tree/'],
    ['Core', 'Kth Smallest Element in a BST', 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/'],
    ['Core', 'Lowest Common Ancestor of a Binary Search Tree', 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/'],
    ['Stretch', 'Construct Binary Tree from Preorder and Inorder Traversal', 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/']
  ],
  'Validation With Bounds': [
    ['Core', 'Validate Binary Search Tree', 'https://leetcode.com/problems/validate-binary-search-tree/'],
    ['Core', 'Recover Binary Search Tree', 'https://leetcode.com/problems/recover-binary-search-tree/'],
    ['Stretch', 'Verify Preorder Serialization of a Binary Tree', 'https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/']
  ],
  'Tries (Prefix Trees)': [
    ['Core', 'Implement Trie (Prefix Tree)', 'https://leetcode.com/problems/implement-trie-prefix-tree/'],
    ['Core', 'Design Add and Search Words Data Structure', 'https://leetcode.com/problems/design-add-and-search-words-data-structure/'],
    ['Core', 'Word Search II', 'https://leetcode.com/problems/word-search-ii/'],
    ['Stretch', 'Replace Words', 'https://leetcode.com/problems/replace-words/']
  ],
  'Backtracking': [
    ['Core', 'Subsets', 'https://leetcode.com/problems/subsets/'],
    ['Core', 'Combination Sum', 'https://leetcode.com/problems/combination-sum/'],
    ['Core', 'Permutations', 'https://leetcode.com/problems/permutations/'],
    ['Core', 'Word Search', 'https://leetcode.com/problems/word-search/'],
    ['Stretch', 'N-Queens', 'https://leetcode.com/problems/n-queens/']
  ],
  'Pruning & Duplicate Handling': [
    ['Core', 'Subsets II', 'https://leetcode.com/problems/subsets-ii/'],
    ['Core', 'Combination Sum II', 'https://leetcode.com/problems/combination-sum-ii/'],
    ['Core', 'Permutations II', 'https://leetcode.com/problems/permutations-ii/'],
    ['Stretch', 'Palindrome Partitioning', 'https://leetcode.com/problems/palindrome-partitioning/']
  ],
  'Graph Representation & Traversal': [
    ['Core', 'Number of Islands', 'https://leetcode.com/problems/number-of-islands/'],
    ['Core', 'Clone Graph', 'https://leetcode.com/problems/clone-graph/'],
    ['Core', 'Max Area of Island', 'https://leetcode.com/problems/max-area-of-island/'],
    ['Stretch', 'Pacific Atlantic Water Flow', 'https://leetcode.com/problems/pacific-atlantic-water-flow/']
  ],
  'Grid as Graph': [
    ['Core', 'Number of Islands', 'https://leetcode.com/problems/number-of-islands/'],
    ['Core', 'Rotting Oranges', 'https://leetcode.com/problems/rotting-oranges/'],
    ['Core', 'Walls and Gates', 'https://leetcode.com/problems/walls-and-gates/'],
    ['Stretch', 'Surrounded Regions', 'https://leetcode.com/problems/surrounded-regions/']
  ],
  'BFS & Shortest Path (Unweighted)': [
    ['Core', 'Rotting Oranges', 'https://leetcode.com/problems/rotting-oranges/'],
    ['Core', 'Open the Lock', 'https://leetcode.com/problems/open-the-lock/'],
    ['Core', 'Word Ladder', 'https://leetcode.com/problems/word-ladder/'],
    ['Stretch', 'Shortest Path in Binary Matrix', 'https://leetcode.com/problems/shortest-path-in-binary-matrix/']
  ],
  'Multi-Source BFS': [
    ['Core', 'Rotting Oranges', 'https://leetcode.com/problems/rotting-oranges/'],
    ['Core', 'Walls and Gates', 'https://leetcode.com/problems/walls-and-gates/'],
    ['Core', '01 Matrix', 'https://leetcode.com/problems/01-matrix/'],
    ['Stretch', 'As Far from Land as Possible', 'https://leetcode.com/problems/as-far-from-land-as-possible/']
  ],
  'Topological Sort': [
    ['Core', 'Course Schedule', 'https://leetcode.com/problems/course-schedule/'],
    ['Core', 'Course Schedule II', 'https://leetcode.com/problems/course-schedule-ii/'],
    ['Core', 'Alien Dictionary', 'https://leetcode.com/problems/alien-dictionary/'],
    ['Stretch', 'Minimum Height Trees', 'https://leetcode.com/problems/minimum-height-trees/']
  ],
  'Union-Find (DSU)': [
    ['Core', 'Number of Connected Components in an Undirected Graph', 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/'],
    ['Core', 'Graph Valid Tree', 'https://leetcode.com/problems/graph-valid-tree/'],
    ['Core', 'Redundant Connection', 'https://leetcode.com/problems/redundant-connection/'],
    ['Stretch', 'Accounts Merge', 'https://leetcode.com/problems/accounts-merge/']
  ],
  'Dijkstra & Weighted Paths': [
    ['Core', 'Network Delay Time', 'https://leetcode.com/problems/network-delay-time/'],
    ['Core', 'Path With Minimum Effort', 'https://leetcode.com/problems/path-with-minimum-effort/'],
    ['Core', 'Cheapest Flights Within K Stops', 'https://leetcode.com/problems/cheapest-flights-within-k-stops/'],
    ['Stretch', 'Swim in Rising Water', 'https://leetcode.com/problems/swim-in-rising-water/']
  ],
  'Minimum Spanning Tree': [
    ['Core', 'Min Cost to Connect All Points', 'https://leetcode.com/problems/min-cost-to-connect-all-points/'],
    ['Core', 'Connecting Cities With Minimum Cost', 'https://leetcode.com/problems/connecting-cities-with-minimum-cost/'],
    ['Stretch', 'Optimize Water Distribution in a Village', 'https://leetcode.com/problems/optimize-water-distribution-in-a-village/']
  ],
  'DP Foundations: State & Transition': [
    ['Warm-up', 'Climbing Stairs', 'https://leetcode.com/problems/climbing-stairs/'],
    ['Core', 'House Robber', 'https://leetcode.com/problems/house-robber/'],
    ['Core', 'Coin Change', 'https://leetcode.com/problems/coin-change/'],
    ['Core', 'Decode Ways', 'https://leetcode.com/problems/decode-ways/'],
    ['Stretch', 'Word Break', 'https://leetcode.com/problems/word-break/']
  ],
  'Knapsack Family': [
    ['Core', 'Partition Equal Subset Sum', 'https://leetcode.com/problems/partition-equal-subset-sum/'],
    ['Core', 'Target Sum', 'https://leetcode.com/problems/target-sum/'],
    ['Core', 'Coin Change II', 'https://leetcode.com/problems/coin-change-ii/'],
    ['Stretch', 'Last Stone Weight II', 'https://leetcode.com/problems/last-stone-weight-ii/']
  ],
  'Grid & Two-Sequence DP': [
    ['Core', 'Unique Paths', 'https://leetcode.com/problems/unique-paths/'],
    ['Core', 'Minimum Path Sum', 'https://leetcode.com/problems/minimum-path-sum/'],
    ['Core', 'Longest Common Subsequence', 'https://leetcode.com/problems/longest-common-subsequence/'],
    ['Stretch', 'Edit Distance', 'https://leetcode.com/problems/edit-distance/']
  ],
  'LIS & Subsequence Family': [
    ['Core', 'Longest Increasing Subsequence', 'https://leetcode.com/problems/longest-increasing-subsequence/'],
    ['Core', 'Russian Doll Envelopes', 'https://leetcode.com/problems/russian-doll-envelopes/'],
    ['Core', 'Maximum Length of Pair Chain', 'https://leetcode.com/problems/maximum-length-of-pair-chain/'],
    ['Stretch', 'Number of Longest Increasing Subsequence', 'https://leetcode.com/problems/number-of-longest-increasing-subsequence/']
  ],
  'State-Machine DP': [
    ['Core', 'Best Time to Buy and Sell Stock', 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/'],
    ['Core', 'Best Time to Buy and Sell Stock II', 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/'],
    ['Core', 'Best Time to Buy and Sell Stock with Cooldown', 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/'],
    ['Stretch', 'Best Time to Buy and Sell Stock IV', 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/']
  ],
  'Interval DP': [
    ['Core', 'Longest Palindromic Substring', 'https://leetcode.com/problems/longest-palindromic-substring/'],
    ['Core', 'Palindromic Substrings', 'https://leetcode.com/problems/palindromic-substrings/'],
    ['Core', 'Burst Balloons', 'https://leetcode.com/problems/burst-balloons/'],
    ['Stretch', 'Minimum Cost to Cut a Stick', 'https://leetcode.com/problems/minimum-cost-to-cut-a-stick/']
  ],
  'Greedy': [
    ['Core', 'Maximum Subarray', 'https://leetcode.com/problems/maximum-subarray/'],
    ['Core', 'Jump Game', 'https://leetcode.com/problems/jump-game/'],
    ['Core', 'Jump Game II', 'https://leetcode.com/problems/jump-game-ii/'],
    ['Core', 'Gas Station', 'https://leetcode.com/problems/gas-station/'],
    ['Stretch', 'Hand of Straights', 'https://leetcode.com/problems/hand-of-straights/']
  ],
  'The Exchange Argument': [
    ['Core', 'Non-overlapping Intervals', 'https://leetcode.com/problems/non-overlapping-intervals/'],
    ['Core', 'Minimum Number of Arrows to Burst Balloons', 'https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/'],
    ['Core', 'Task Scheduler', 'https://leetcode.com/problems/task-scheduler/'],
    ['Stretch', 'Candy', 'https://leetcode.com/problems/candy/']
  ],
  'Huffman Coding & Decoding': [
    ['Core', 'Minimum Cost to Connect Sticks', 'https://leetcode.com/problems/minimum-cost-to-connect-sticks/'],
    ['Core', 'Last Stone Weight', 'https://leetcode.com/problems/last-stone-weight/'],
    ['Core', 'Kth Largest Element in an Array', 'https://leetcode.com/problems/kth-largest-element-in-an-array/'],
    ['Huffman Drills', 'Build a Huffman tree from `{a: 5, b: 9, c: 12, d: 13, e: 16, f: 45}` and write each symbol code.', ''],
    ['Huffman Drills', 'Given a Huffman tree, decode a bitstream by emitting only at leaves.', ''],
    ['Huffman Drills', 'Prove why the two lowest-frequency symbols can be siblings in an optimal tree.', '']
  ],
  'Divide and Conquer': [
    ['Core', 'Maximum Subarray', 'https://leetcode.com/problems/maximum-subarray/'],
    ['Core', 'Sort List', 'https://leetcode.com/problems/sort-list/'],
    ['Core', 'Kth Largest Element in an Array', 'https://leetcode.com/problems/kth-largest-element-in-an-array/'],
    ['Stretch', 'Reverse Pairs', 'https://leetcode.com/problems/reverse-pairs/']
  ]
};

function renderSection(entries) {
  const lines = ['## Practice Questions', ''];
  let bucket = '';
  for (const [group, title, url] of entries) {
    if (group !== bucket) {
      if (bucket) lines.push('');
      bucket = group;
      lines.push(`### ${group}`);
      lines.push('');
    }
    lines.push(url ? `- [ ] [${title}](${url})` : `- [ ] ${title}`);
  }
  lines.push('');
  return lines.join('\n');
}

let added = 0;
let skippedDirty = 0;
let alreadyHad = 0;
let notFound = 0;

const nodesByLabel = new Map(store.readTab('dsa').map((node) => [node.data.label, node]));

for (const [label, entries] of Object.entries(problems)) {
  const node = nodesByLabel.get(label);
  if (!node) {
    console.log(`missing label: ${label}`);
    notFound += 1;
    continue;
  }

  const rel = path.relative(ROOT, node.file);
  if (dirty.has(rel)) {
    console.log(`skipped dirty: ${rel}`);
    skippedDirty += 1;
    continue;
  }

  if (/(^|\n)##\s+Practice Questions\s*\n/i.test(node.body)) {
    alreadyHad += 1;
    continue;
  }

  const data = { ...node.data, last_updated: review.today() };
  const body = `${node.body.trimEnd()}\n\n${renderSection(entries)}`;
  fs.writeFileSync(node.file, fm.stringify(data, body), 'utf8');
  added += 1;
}

console.log(JSON.stringify({ added, skippedDirty, alreadyHad, notFound }, null, 2));
