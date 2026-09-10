---
id: DSA-023
tab: dsa
parent: DSA-022
kind: topic
label: Graph Representation & Traversal
subtitle: ""
glyph: 🗺️
picture: "An address book of stations, each listing only its direct neighbours."
tags: [fundamental, must-know]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 52e8bd60f6be
---
## Memory Hooks

- **Adjacency list unless dense** — a map from node to neighbour list. Matrices only when the graph is dense or you need O(1) edge lookup.
- **A grid is a graph** — cells are nodes, the four directions are edges. Half of "matrix" problems are graph problems in disguise.

## Complexity & Derivation

- **Typical time:** O(V + E) with adjacency lists.
- **Typical space:** O(V + E) for the graph plus O(V) for visited and recursion/queue.
- **Quick derivation:** Each vertex is marked once and each adjacency entry is scanned once.

## Core Idea

Every graph algorithm is a traversal plus bookkeeping. The visited set is not an optimisation, it is what makes termination possible on cyclic graphs.

## Recognition Signals

- "islands"/"regions"/"connected"
- grid flood-fill
- anything with dependencies

## Pitfalls

- Marking visited on dequeue instead of enqueue in BFS — nodes get queued many times.

## Practice

- Number of Islands
- Clone Graph
- Pacific Atlantic Water Flow

## Practice Questions

### Core

- [ ] [Number of Islands](https://leetcode.com/problems/number-of-islands/)
- [ ] [Clone Graph](https://leetcode.com/problems/clone-graph/)
- [ ] [Max Area of Island](https://leetcode.com/problems/max-area-of-island/)

### Stretch

- [ ] [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
