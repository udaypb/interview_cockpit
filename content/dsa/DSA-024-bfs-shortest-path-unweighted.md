---
id: DSA-024
tab: dsa
parent: DSA-022
kind: topic
label: BFS & Shortest Path (Unweighted)
subtitle: ""
glyph: 🌊
picture: "Ink dropped in water: it reaches everything one ring at a time, so the first arrival is the shortest."
tags: [pattern, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: [DSA-027, DSA-023, DSA-051]
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **First time you reach a node by BFS is the shortest path** — because you expand in ring order. That is the entire proof, and it only holds when all edges cost the same.
- **Level-by-level = process the queue length you had at the top of the loop.** That snapshot is how you count steps.

## Core Idea

BFS explores in order of distance, so it answers "fewest steps" on unweighted graphs. Weighted edges break the ring order — that is where Dijkstra begins.

## Recognition Signals

- "minimum number of steps/moves"
- "shortest path" with equal edge cost
- "rotting oranges"/"word ladder"

## Pitfalls

- Using DFS for shortest path on an unweighted graph — it finds *a* path, not the shortest.

## Practice

- Rotting Oranges
- Word Ladder
- 01 Matrix

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
