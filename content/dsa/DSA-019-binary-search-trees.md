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
status: red
last_reviewed: 2026-09-06
next_review: 2026-09-07
review_count: 1
review_streak: 0
interval_days: 1
collapsed: false
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: b20cd81a278e
---
## Memory Hooks

- **In-order traversal of a BST is sorted** — that single fact answers validation, k-th smallest, and range queries.
- **Validate with bounds, not with parents** — pass (min, max) down. Checking only `left < node < right` locally is the classic wrong answer.

## Complexity & Derivation

- **Typical time:** O(h) per search/insert/delete, O(log n) when balanced and O(n) when skewed.
- **Typical space:** O(h) recursive, O(1) iterative.
- **Quick derivation:** Each comparison chooses one child and discards the other subtree; the number of choices equals tree height.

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

## Practice Questions

### Core

- [ ] [Validate BST](https://leetcode.com/problems/validate-binary-search-tree/)
- [ ] [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/)
- [ ] [Lowest Common Ancestor of a BST](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/)

### Medium

- [ ] [Insert into a Binary Search Tree](https://leetcode.com/problems/insert-into-a-binary-search-tree/)

### Hard

- [ ] [Recover Binary Search Tree](https://leetcode.com/problems/recover-binary-search-tree/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_

## Review Log

| Date | Marked | Interval | Note |
|------|--------|----------|------|
| 2026-09-06 | red | 1d |  |
