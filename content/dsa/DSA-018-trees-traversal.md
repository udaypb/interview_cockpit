---
id: DSA-018
tab: dsa
parent: DSA-016
kind: topic
label: Trees & Traversal
subtitle: ""
glyph: 🌲
picture: "A family tree you can read three ways: name-first, name-middle, name-last."
tags: [fundamental, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: [DSA-019, DSA-023, DSA-071]
order: 20
status: unset
review_count: 0
collapsed: false
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: ["A BST is this structure plus an ordering invariant, which is what makes in-order sorted.", "Trees are the acyclic special case, which is why no visited set is needed.", Traversal order is exactly what encodes and rebuilds the shape.]
---
## Memory Hooks

- **Pre / In / Post = when you touch the parent** — before children, between them, after them. Post-order is the one that lets a child report upward, which is why every "compute something from below" problem is post-order.
- **Return-value recursion** — decide what one node returns to its parent and the code is four lines. Most tree problems are "what does a subtree need to report?"

## Complexity & Derivation

- **Typical time:** O(n) for DFS/BFS over all nodes.
- **Typical space:** O(h) for recursive DFS stack, O(w) for BFS queue, O(n) worst case.
- **Quick derivation:** Each node contributes constant work once; the auxiliary bound is the largest active frontier or call stack.

## Core Idea

Trees are recursion made visible: each node poses the same problem on a strictly smaller input. DFS explores depth (call stack), BFS explores breadth (queue) and gives you levels.

## Strategy Cheatcode

- Ask what one node must return to its parent: height, sum, path, validity, or a tuple.
- Pick traversal by when the parent can be solved: pre-order for carrying state downward, post-order for combining children upward, BFS for levels.
- For root-finding from unordered nodes, mark every child; the node never marked as a child is the root.

## Recognition Signals

- "depth"/"path"/"level order"/"balanced"/"lowest common ancestor"

## Pitfalls

- Recursing without a null base case.
- Using global mutable state when a return value would do — it breaks when the interviewer asks for a second call.

## Practice

- Invert Binary Tree
- Maximum Depth
- Diameter of Binary Tree
- Binary Tree Level Order Traversal
- Lowest Common Ancestor
- Serialize and Deserialize Binary Tree
- Find Root of N-Ary Tree

## Practice Questions

### Warm-up

- [ ] [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/)

### Core

- [ ] [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/)
- [ ] [Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/)
- [ ] [Same Tree](https://leetcode.com/problems/same-tree/)
- [ ] [Subtree of Another Tree](https://leetcode.com/problems/subtree-of-another-tree/)
- [ ] [Find Root of N-Ary Tree](https://leetcode.com/problems/find-root-of-n-ary-tree/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
