---
id: DSA-055
tab: dsa
parent: DSA-024
kind: topic
label: Multi-Source BFS
subtitle: ""
glyph: 💧
picture: "Rain falling on many points at once, every ripple spreading together."
tags: [pattern, underrated, weak]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: []
order: 10
status: red
review_count: 1
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
last_reviewed: 2026-09-11
next_review: 2026-09-12
review_streak: 0
interval_days: 1
---
## Memory Hooks

- **Start with every fire lit** — enqueue all sources before the first pop. Then the wavefront expands in lockstep and the first visit is the nearest source.
- **One BFS replaces many BFS runs** — do not launch a search from each empty cell. Flip the viewpoint: start from all targets and let distance flow outward.

## Complexity & Derivation

- **Typical time:** O(V + E), often O(rows * cols) on grids.
- **Typical space:** O(V) for the queue and distance/visited state.
- **Quick derivation:** Starting from many sources changes the initial queue, not the fact that each vertex is processed once.

## Core Idea

Because BFS expands in ring order, starting with many nodes at distance 0 produces a simultaneous frontier, giving nearest-source distances in a single O(V+E) pass.

## Strategy Cheatcode

- Push every source into the queue before the first BFS step; they all start at distance 0.
- When two processes compete, precompute the hazard arrival times first, then run your movement BFS against those times.
- Compare arrival times carefully at the destination; some problems allow arriving exactly when the hazard arrives, others do not.

## Recognition Signals

- "rotting oranges"
- "distance to nearest 0"
- "walls and gates"

## Pitfalls

- Running a separate BFS per source and turning O(V+E) into O(k(V+E)).

## Practice

- Rotting Oranges
- 01 Matrix
- Walls and Gates
- Escape the Spreading Fire

## Practice Questions

### Core

- [ ] [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/)
- [ ] [Walls and Gates](https://leetcode.com/problems/walls-and-gates/)
- [ ] [01 Matrix](https://leetcode.com/problems/01-matrix/)

### Stretch

- [ ] [As Far from Land as Possible](https://leetcode.com/problems/as-far-from-land-as-possible/)
- [ ] [Escape the Spreading Fire](https://leetcode.com/problems/escape-the-spreading-fire/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_

## Review Log

| Date | Marked | Interval | Note |
|------|--------|----------|------|
| 2026-09-11 | red | 1d |  |
