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
last_updated: 2026-09-06
---
## Memory Hooks

- **Snapshot the queue length at the top of the loop — that is one level.** Every "per level" problem is that one line.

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
