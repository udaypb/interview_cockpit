---
id: DSA-071
tab: dsa
parent: DSA-018
kind: topic
label: Serialize & Reconstruct
subtitle: ""
glyph: 📦
picture: Flat-packing a tree with null markers so it can be rebuilt with no ambiguity.
tags: [pattern, must-know]
memory_technique: dual-coding
difficulty: hard
source: neetcode
trap: false
links: [DSA-018, DSA-051]
order: 30
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: 32d631fcafd7
link_reasons: [Pre-order plus null markers is the traversal that preserves shape., The BFS encoding is the common alternative to the pre-order one.]
---
## Memory Hooks

- **Nulls are the shape.** A pre-order walk that emits a sentinel for every empty child is uniquely rebuildable; one that skips nulls is not.
- **Two traversals pin a tree without sentinels** — pre-order gives you the root, in-order tells you where it splits. Either sentinels or two orders; never neither.

## Complexity & Derivation

- **Typical time:** O(n) to serialise and O(n) to rebuild.
- **Typical space:** O(n) for the output plus O(h) recursion.
- **Quick derivation:** Each node is emitted once and consumed once; a hash map of value to index keeps the two-traversal rebuild linear.

## Core Idea

Serialisation must preserve structure, not just values. Pre-order with null markers encodes shape inline; the pre-order + in-order pair encodes it by intersection, which is why that pair is the classic reconstruct problem.

## Recognition Signals

- "serialize and deserialize"
- "construct tree from preorder and inorder"
- "encode a tree as a string"

## Pitfalls

- Assuming values are unique when reconstructing from two traversals — the index lookup breaks if they are not.
- Using in-order alone, which is ambiguous.

## Practice

- Serialize and Deserialize Binary Tree (LC 297)
- Construct Binary Tree from Preorder and Inorder (LC 105)
- Serialize and Deserialize BST (LC 449)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
