---
id: DSA-026
tab: dsa
parent: DSA-022
kind: topic
label: Union-Find (DSU)
subtitle: ""
glyph: 🔗
picture: "Clubs merging: everyone points at their club president, and presidents merge with a handshake."
tags: [structure, underrated]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: [DSA-028, DSA-023]
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Union-find answers "same group?" as edges arrive** — it is the online counterpart to a one-shot DFS.
- **Path compression + union by rank ⇒ effectively O(1).** Say "inverse Ackermann, effectively constant" and move on.

## Core Idea

DSU maintains disjoint sets under merge and membership queries. It shines when connectivity is built incrementally, where re-running DFS after each edge would be O(E·V).

## Recognition Signals

- "number of connected components"
- "redundant connection"
- "accounts merge"
- Kruskal MST

## Pitfalls

- Skipping path compression, which quietly degrades to O(n) per find on adversarial inputs.

## Practice

- Number of Connected Components
- Redundant Connection
- Accounts Merge

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
