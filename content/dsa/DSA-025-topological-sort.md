---
id: DSA-025
tab: dsa
parent: DSA-022
kind: topic
label: Topological Sort
subtitle: ""
glyph: 📋
picture: "A build schedule: you cannot pour the roof before the walls, and a cycle means the plan is impossible."
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: [DSA-023, DSA-030]
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **"Prerequisite" / "order of tasks" ⇒ topo sort.** Kahn: repeatedly take a node with in-degree zero.
- **Cycle detection is free** — if you emit fewer than n nodes, a cycle exists. That is how "Course Schedule" is answered.

## Core Idea

A topological order exists iff the graph is a DAG. Kahn peels off zero-in-degree nodes; DFS produces the reverse post-order. Both are O(V+E).

## Recognition Signals

- "course schedule"/"build order"/"dependency"
- "is it possible to finish"

## Pitfalls

- Building the edge direction backwards — write down "A must come before B ⇒ edge A→B" explicitly.

## Practice

- Course Schedule
- Course Schedule II
- Alien Dictionary

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
