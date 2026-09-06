---
id: DSA-028
tab: dsa
parent: DSA-022
kind: topic
label: Minimum Spanning Tree
subtitle: ""
glyph: 🌉
picture: "Wiring every house with the least cable, and never closing a loop."
tags: [pattern, rare]
memory_technique: dual-coding
difficulty: hard
source: algomonster
trap: false
links: []
order: 60
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Kruskal = sort edges + union-find; Prim = Dijkstra-shaped growth from one node.** Kruskal for sparse edge lists, Prim for dense graphs.

## Core Idea

An MST connects all nodes with minimum total edge weight and no cycles. Both classic algorithms are greedy, justified by the cut property.

## Recognition Signals

- "connect all points at minimum cost"
- "minimum cost to connect all cities"

## Pitfalls

- Forgetting that MST is undirected — directed minimum spanning arborescence is a different (rarely asked) problem.

## Practice

- Min Cost to Connect All Points
- Connecting Cities With Minimum Cost

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
