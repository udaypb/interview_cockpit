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
links: [DSA-019, DSA-023]
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Pre / In / Post = when you touch the parent** — before children, between them, after them. Post-order is the one that lets a child report upward, which is why every "compute something from below" problem is post-order.
- **Return-value recursion** — decide what one node returns to its parent and the code is four lines. Most tree problems are "what does a subtree need to report?"

## Core Idea

Trees are recursion made visible: each node poses the same problem on a strictly smaller input. DFS explores depth (call stack), BFS explores breadth (queue) and gives you levels.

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
