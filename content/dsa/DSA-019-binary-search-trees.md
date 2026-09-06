---
id: DSA-019
tab: dsa
parent: DSA-016
kind: topic
label: Binary Search Trees
subtitle: ""
glyph: 🎋
picture: "A tree where every left branch whispers \"smaller\" and every right branch \"bigger\"."
tags: [fundamental]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: []
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **In-order traversal of a BST is sorted** — that single fact answers validation, k-th smallest, and range queries.
- **Validate with bounds, not with parents** — pass (min, max) down. Checking only `left < node < right` locally is the classic wrong answer.

## Core Idea

The BST invariant makes search O(height). Balanced that is O(log n); degenerate it is O(n), which is exactly why balanced trees (AVL, red-black) and B-trees exist — and why database indexes use B-trees.

## Recognition Signals

- "BST"
- "k-th smallest"
- "validate"
- "insert/delete into BST"

## Pitfalls

- Forgetting that duplicates need a stated convention.
- Assuming balance without being told.

## Practice

- Validate BST
- Kth Smallest Element in a BST
- Lowest Common Ancestor of a BST

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
