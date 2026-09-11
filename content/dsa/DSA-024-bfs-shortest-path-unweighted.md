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
last_updated: 2026-09-11
seed_hash: custom
link_reasons: [Dijkstra is this algorithm with the queue swapped for a min-heap once edges have weight., BFS needs the adjacency structure and visited set defined there., "A tree is a graph with no cycles, so level-order is BFS without the visited set."]
---
## Memory Hooks

- **First time you reach a node by BFS is the shortest path** — because you expand in ring order. That is the entire proof, and it only holds when all edges cost the same.
- **Level-by-level = process the queue length you had at the top of the loop.** That snapshot is how you count steps.

## Complexity & Derivation

- **Typical time:** O(V + E).
- **Typical space:** O(V) for visited, distance, and queue, excluding graph storage.
- **Quick derivation:** BFS enqueues each vertex once and scans each outgoing edge from the dequeued vertex once.

## Core Idea

BFS explores in order of distance, so it answers "fewest steps" on unweighted graphs. Weighted edges break the ring order — that is where Dijkstra begins.

## Strategy Cheatcode

- Use BFS when every move costs exactly one. First visit equals shortest distance.
- Store `(node, distance)` or process by queue-size levels; do not infer distance from loop count accidentally.
- For infinite or implicit graphs, bound by symmetry or visited-state rules before enqueueing.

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
- Minimum Knight Moves

## Practice Questions

### Core

- [ ] [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/)
- [ ] [Open the Lock](https://leetcode.com/problems/open-the-lock/)
- [ ] [Word Ladder](https://leetcode.com/problems/word-ladder/)

### Stretch

- [ ] [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/)
- [ ] [Minimum Knight Moves](https://leetcode.com/problems/minimum-knight-moves/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
