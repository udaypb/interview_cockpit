---
id: DSA-016
tab: dsa
parent: DSA-001
kind: branch
label: Room 3 · Recursive Structures
subtitle: "Same shape, smaller input"
glyph: 🌳
picture: "A tree house: every branch is itself a smaller tree house with the same rules."
acronym: "Same shape, smaller input"
tags: [room]
memory_technique: story-linking
source: seed
order: 30
walk_order: 3
status: unset
review_count: 0
collapsed: false
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 35df4862ce99
---
## Memory Hooks

- **Acronym** — Same shape, smaller input
- **Picture** — A tree house: every branch is itself a smaller tree house with the same rules.
- **Walk the room** — You climb the pointer-chain (linked list), reach the tree house (trees), find the sorted room (BST), the spelling room (trie), and the room where you try every door and undo (backtracking).

## Complexity & Derivation

- **Typical time:** O(n) for traversals; exponential for unconstrained backtracking before pruning.
- **Typical space:** O(h) recursion stack for trees/lists, O(n) for copies/visited sets, or O(branching^depth) output.
- **Quick derivation:** Count nodes/choices visited, then add stack depth separately from any generated output.

## Core Idea

This room groups 5 topics. Chunking works because working memory holds only a handful of slots — one room is one slot.

## Practice Questions

### Core

- [ ] [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/)
- [ ] [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/)
- [ ] [Validate BST](https://leetcode.com/problems/validate-binary-search-tree/)

### Medium

- [ ] [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/)

### Hard

- [ ] [N-Queens](https://leetcode.com/problems/n-queens/)

## Contents

- Linked Lists
- Trees & Traversal
- Binary Search Trees
- Tries (Prefix Trees)
- Backtracking

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
