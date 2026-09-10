---
id: DSA-022
tab: dsa
parent: DSA-001
kind: branch
label: Room 4 · Graphs
subtitle: Visited set or infinite loop
glyph: 🕸️
picture: "A subway map: stations, tunnels, and a rule that you never re-ride a tunnel you already took."
acronym: Visited set or infinite loop
tags: [room]
memory_technique: dual-coding
source: seed
order: 40
walk_order: 4
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: bca00ec91c0c
---
## Memory Hooks

- **Acronym** — Visited set or infinite loop
- **Picture** — A subway map: stations, tunnels, and a rule that you never re-ride a tunnel you already took.
- **Walk the room** — You flood the map level by level (BFS), you dive down one line to its end (DFS), you find which stations share a network (union-find), you order the construction works (topo sort), and you price the fastest route (Dijkstra).

## Complexity & Derivation

- **Typical time:** O(V + E) for traversal families, O(E log V) when a priority queue is central.
- **Typical space:** O(V + E) for adjacency plus O(V) for visited/frontier structures.
- **Quick derivation:** Graph costs are counted by vertices and edges, not array length; every adjacency-list edge is inspected at most a bounded number of times.

## Core Idea

This room groups 6 topics. Chunking works because working memory holds only a handful of slots — one room is one slot.

## Practice Questions

### Core

- [ ] [Number of Islands](https://leetcode.com/problems/number-of-islands/)
- [ ] [Clone Graph](https://leetcode.com/problems/clone-graph/)
- [ ] [Course Schedule](https://leetcode.com/problems/course-schedule/)

### Medium

- [ ] [Network Delay Time](https://leetcode.com/problems/network-delay-time/)

### Hard

- [ ] [Word Ladder](https://leetcode.com/problems/word-ladder/)

## Contents

- Graph Representation & Traversal
- BFS & Shortest Path (Unweighted)
- Topological Sort
- Union-Find (DSU)
- Dijkstra & Weighted Paths
- Minimum Spanning Tree

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
