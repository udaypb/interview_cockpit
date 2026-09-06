---
id: DSA-055
tab: dsa
parent: DSA-024
kind: topic
label: Multi-Source BFS
subtitle: ""
glyph: 💧
picture: "Rain falling on many points at once, every ripple spreading together."
tags: [pattern, underrated]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Seed the queue with every source before the first pop.** All sources then expand in lockstep, so the first time a cell is reached it holds the distance to the *nearest* source — one BFS instead of one per source.

## Core Idea

Because BFS expands in ring order, starting with many nodes at distance 0 produces a simultaneous frontier, giving nearest-source distances in a single O(V+E) pass.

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
