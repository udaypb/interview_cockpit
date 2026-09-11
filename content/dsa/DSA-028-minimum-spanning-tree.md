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
last_updated: 2026-09-11
seed_hash: custom
---
## Memory Hooks

- **Kruskal sorts edges; Prim grows a frontier** — Kruskal is "take the cheapest safe edge" with union-find, Prim is Dijkstra-shaped expansion from one starting node.
- **You are connecting every node with no cycles** — the moment an edge would close a loop, it cannot help the minimum tree. Union-find is just the cycle alarm.

## Complexity & Derivation

- **Typical time:** O(E log E) for Kruskal, or O(E log V) for Prim with a heap.
- **Typical space:** O(V + E) depending on edge storage and DSU/heap.
- **Quick derivation:** Kruskal sorts edges then does near-constant DSU checks; Prim grows a frontier using heap replacement.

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

## Practice Questions

### Core

- [ ] [Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/)
- [ ] [Connecting Cities With Minimum Cost](https://leetcode.com/problems/connecting-cities-with-minimum-cost/)

### Stretch

- [ ] [Optimize Water Distribution in a Village](https://leetcode.com/problems/optimize-water-distribution-in-a-village/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
