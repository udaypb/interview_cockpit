---
id: DSA-052
tab: dsa
parent: DSA-019
kind: topic
label: Validation With Bounds
subtitle: ""
glyph: 🚧
picture: "Every node handed a permitted range by its parent, not just a glance at its two children."
tags: [pattern, trap]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: true
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **Every node carries a legal range** — pass min and max down from ancestors, not just from the parent. A local child check misses deep violations.
- **The ancestor is the trap** — a right-left grandchild can be less than the root and still pass local checks. Bounds remember the ancestors you cannot see.

## Complexity & Derivation

- **Typical time:** O(h) per search/insert/delete, O(log n) when balanced and O(n) when skewed.
- **Typical space:** O(h) recursive, O(1) iterative.
- **Quick derivation:** Each comparison chooses one child and discards the other subtree; the number of choices equals tree height.

## Core Idea

The BST property is global: every node in a left subtree must be below the ancestor, not merely below its parent. Carrying bounds downward enforces the global invariant in one pass.

## Recognition Signals

- "validate BST"
- "recover BST"

## Pitfalls

- Using int min/max as sentinels when node values can equal them — use null or long.

## Practice

- Validate Binary Search Tree
- Recover Binary Search Tree

## Practice Questions

### Core

- [ ] [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/)
- [ ] [Recover Binary Search Tree](https://leetcode.com/problems/recover-binary-search-tree/)

### Stretch

- [ ] [Verify Preorder Serialization of a Binary Tree](https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
