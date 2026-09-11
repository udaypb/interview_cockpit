---
id: DSA-050
tab: dsa
parent: DSA-018
kind: topic
label: Post-Order Reporting
subtitle: ""
glyph: 📤
picture: Every child hands its parent a small report before the parent speaks.
tags: [pattern, must-know]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 0cd18131c933
---
## Memory Hooks

- **Decide what one node returns to its parent, and the recursion writes itself.** Height? Sum? A (isBalanced, height) pair? Name the return type first.
- **"Compute something from below" is always post-order.** Diameter, balance, subtree sums, and LCA all fall out of it.

## Complexity & Derivation

- **Typical time:** O(n) for DFS/BFS over all nodes.
- **Typical space:** O(h) for recursive DFS stack, O(w) for BFS queue, O(n) worst case.
- **Quick derivation:** Each node contributes constant work once; the auxiliary bound is the largest active frontier or call stack.

## Core Idea

Post-order visits both children before the parent, so a node can combine finished results from below. Returning a small tuple avoids the global mutable state that breaks on a second call.

## Recognition Signals

- "diameter"
- "is balanced"
- "maximum path sum"
- "lowest common ancestor"

## Pitfalls

- Using a global variable to accumulate the answer and forgetting to reset it.

## Practice

- Diameter of Binary Tree
- Balanced Binary Tree
- Binary Tree Maximum Path Sum

## Practice Questions

### Core

- [ ] [Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/)
- [ ] [Balanced Binary Tree](https://leetcode.com/problems/balanced-binary-tree/)
- [ ] [Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/)

### Stretch

- [ ] [Serialize and Deserialize Binary Tree](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
