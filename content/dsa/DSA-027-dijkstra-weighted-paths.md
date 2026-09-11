---
id: DSA-027
tab: dsa
parent: DSA-022
kind: topic
label: Dijkstra & Weighted Paths
subtitle: ""
glyph: 💰
picture: A toll-road map where you always drive the cheapest unexplored road next.
tags: [pattern]
memory_technique: dual-coding
difficulty: hard
source: neetcode
trap: false
links: [DSA-013]
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: dba063a56399
link_reasons: [The priority queue that orders the frontier by cost is exactly this heap.]
---
## Memory Hooks

- **Dijkstra = BFS with a priority queue** — replace the FIFO queue with a min-heap keyed on cost. That is literally the only structural change.
- **Negative edges break it** — a cheap edge discovered late can undercut a finalised node. Negative weights mean Bellman-Ford.

## Complexity & Derivation

- **Typical time:** O((V + E) log V) with adjacency lists and a binary heap.
- **Typical space:** O(V + E) for graph plus O(V) distances and heap entries, sometimes O(E) heap entries with lazy deletion.
- **Quick derivation:** Each edge relaxation may push a heap candidate; heap operations cost log V.

## Core Idea

Greedily finalising the cheapest unvisited node is correct only when extending a path can never make it cheaper — i.e. non-negative weights. O((V+E) log V) with a binary heap.

## Recognition Signals

- "cheapest"/"fastest" with varying edge cost
- "network delay time"
- flights with weights

## Pitfalls

- Not skipping stale heap entries — check whether the popped distance is worse than the recorded one.

## Practice

- Network Delay Time
- Cheapest Flights Within K Stops
- Path With Minimum Effort

## Practice Questions

### Core

- [ ] [Network Delay Time](https://leetcode.com/problems/network-delay-time/)
- [ ] [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/)
- [ ] [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/)

### Stretch

- [ ] [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
