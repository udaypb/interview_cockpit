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
last_updated: 2026-09-11
seed_hash: custom
link_reasons: [It is a traversal with in-degree bookkeeping layered on top., DP on a DAG needs a topological order so subproblems are solved before their dependents.]
---
## Memory Hooks

- **"Prerequisite" / "order of tasks" ⇒ topo sort.** Kahn: repeatedly take a node with in-degree zero.
- **Cycle detection is free** — if you emit fewer than n nodes, a cycle exists. That is how "Course Schedule" is answered.

## Complexity & Derivation

- **Typical time:** O(V + E).
- **Typical space:** O(V + E) for adjacency plus O(V) for indegrees/queue or recursion state.
- **Quick derivation:** Build indegrees by scanning edges once, then remove each vertex and edge once.

## Core Idea

A topological order exists iff the graph is a DAG. Kahn peels off zero-in-degree nodes; DFS produces the reverse post-order. Both are O(V+E).

## Strategy Cheatcode

- Translate "A must happen before B" into edge `A -> B`; write one example before coding.
- Kahn's algorithm: build indegrees, queue all zero-indegree nodes, pop, decrement neighbors.
- Cycles are detected by count: if you emit fewer than all nodes, some dependency loop remains.

## Recognition Signals

- "course schedule"/"build order"/"dependency"
- "is it possible to finish"

## Pitfalls

- Building the edge direction backwards — write down "A must come before B ⇒ edge A→B" explicitly.

## Practice

- Course Schedule
- Course Schedule II
- Alien Dictionary
- String Template Substitution with Nested Variable Replacement and Cycle Detection

## Practice Questions

### Core

- [ ] [Course Schedule](https://leetcode.com/problems/course-schedule/)
- [ ] [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/)
- [ ] [Alien Dictionary](https://leetcode.com/problems/alien-dictionary/)

### Stretch

- [ ] [Minimum Height Trees](https://leetcode.com/problems/minimum-height-trees/)
- [ ] String Template Substitution with Nested Variable Replacement and Cycle Detection

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
