---
id: DSA-054
tab: dsa
parent: DSA-023
kind: topic
label: Grid as Graph
subtitle: ""
glyph: 🧊
picture: Graph paper where each square holds hands with its four neighbours.
tags: [pattern, must-know]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: []
order: 10
status: yellow
review_count: 1
created: 2026-09-06
last_updated: 2026-10-04
seed_hash: custom
last_reviewed: 2026-10-04
next_review: 2026-10-11
review_streak: 1
interval_days: 7
---
## Memory Hooks

- **Cell = node, the four directions = edges.** Half of all "matrix" problems are graph problems wearing a disguise.
- **Mutate the grid as your visited set** when you are allowed to — no extra memory, and no set lookups.

## Complexity & Derivation

- **Typical time:** O(rows * cols), equivalent to O(V + E) with at most four edges per cell.
- **Typical space:** O(rows * cols) for visited/frontier in the worst case.
- **Quick derivation:** Each cell becomes a vertex; each direction check is constant, so traversal is linear in cell count.

## Core Idea

Treating a grid as an implicit graph means BFS/DFS apply unchanged; you just generate neighbours arithmetically instead of reading an adjacency list.

## Strategy Cheatcode

- Treat each cell as a node and write the four direction deltas once.
- For counting components, start DFS/BFS only from unseen matching cells and mark the whole component immediately.
- For "closed/contained" islands, traverse the whole component and accumulate a boolean; do not return early before marking every cell.

## Recognition Signals

- "number of islands"
- "flood fill"
- "surrounded regions"
- "shortest path in a maze"

## Pitfalls

- Forgetting bounds checks before indexing a neighbour.

## Practice

- Number of Islands
- Surrounded Regions
- Pacific Atlantic Water Flow
- Count Lakes
- Count Sub Islands
- Number of Closed Islands

## Practice Questions

### Core

- [x] [Number of Islands](https://leetcode.com/problems/number-of-islands/)
- [x] [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/)
- [ ] [Walls and Gates](https://leetcode.com/problems/walls-and-gates/)

### Stretch

- [ ] [Surrounded Regions](https://leetcode.com/problems/surrounded-regions/)
- [ ] Count Lakes
- [ ] [Count Sub Islands](https://leetcode.com/problems/count-sub-islands/)
- [ ] [Number of Closed Islands](https://leetcode.com/problems/number-of-closed-islands/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_

## Review Log

| Date | Marked | Interval | Note |
|------|--------|----------|------|
| 2026-10-04 | yellow | 7d |  |
