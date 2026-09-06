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
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Cell = node, the four directions = edges.** Half of all "matrix" problems are graph problems wearing a disguise.
- **Mutate the grid as your visited set** when you are allowed to — no extra memory, and no set lookups.

## Core Idea

Treating a grid as an implicit graph means BFS/DFS apply unchanged; you just generate neighbours arithmetically instead of reading an adjacency list.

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
