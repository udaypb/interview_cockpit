---
id: DSA-051
tab: dsa
parent: DSA-018
kind: topic
label: Level-Order & BFS on Trees
subtitle: ""
glyph: 🪜
picture: "Reading a family tree one generation at a time, left to right."
tags: [pattern]
memory_technique: dual-coding
difficulty: easy
source: neetcode
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **Queue length snapshot equals one level** — take `size = queue.length` before the loop, process exactly that many nodes, then the next level is already waiting.
- **BFS reads the tree by floors** — use it for right side view, averages, zigzag, and anything that says "per level". DFS can do it, but BFS speaks the prompt's language.

## Complexity & Derivation

- **Typical time:** O(n) for DFS/BFS over all nodes.
- **Typical space:** O(h) for recursive DFS stack, O(w) for BFS queue, O(n) worst case.
- **Quick derivation:** Each node contributes constant work once; the auxiliary bound is the largest active frontier or call stack.

## Core Idea

Processing exactly the nodes queued at the start of an iteration isolates a level, which is what gives you level sums, right-side views and zigzag order.

## Recognition Signals

- "level order"
- "right side view"
- "minimum depth"
- "zigzag"

## Pitfalls

- Reading `queue.length` inside the loop after you have already pushed children.

## Practice

- Binary Tree Level Order Traversal
- Binary Tree Right Side View
- Minimum Depth of Binary Tree

## Practice Questions

### Core

- [ ] [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/)
- [ ] [Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/)
- [ ] [Average of Levels in Binary Tree](https://leetcode.com/problems/average-of-levels-in-binary-tree/)

### Stretch

- [ ] [Populating Next Right Pointers in Each Node](https://leetcode.com/problems/populating-next-right-pointers-in-each-node/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
