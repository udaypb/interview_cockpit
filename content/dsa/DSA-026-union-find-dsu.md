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
last_updated: 2026-09-11
seed_hash: custom
link_reasons: [Kruskal is just sorted edges plus this structure to reject cycles., DSU answers connectivity as edges arrive; DFS answers it for a graph you already hold.]
---
## Memory Hooks

- **Union-find answers "same group?" as edges arrive** — it is the online counterpart to a one-shot DFS.
- **Path compression + union by rank ⇒ effectively O(1).** Say "inverse Ackermann, effectively constant" and move on.

## Complexity & Derivation

- **Typical time:** Almost O(1) amortised per union/find, formally O(alpha(n)) with path compression and union by rank/size.
- **Typical space:** O(n) for parent and rank/size arrays.
- **Quick derivation:** Compression flattens future paths and rank limits height; the inverse-Ackermann factor is effectively constant in interviews.

## Core Idea

DSU maintains disjoint sets under merge and membership queries. It shines when connectivity is built incrementally, where re-running DFS after each edge would be O(E·V).

## Strategy Cheatcode

- If swaps/edges make items freely interchangeable inside components, union the endpoints first and solve each component independently.
- Always implement both path compression and union by size/rank; then each operation is effectively constant.
- After unions, group by root. Most DSU answers come from sorting or aggregating inside those root buckets.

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
- Smallest String With Swaps

## Practice Questions

### Core

- [ ] [Number of Connected Components in an Undirected Graph](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/)
- [ ] [Graph Valid Tree](https://leetcode.com/problems/graph-valid-tree/)
- [ ] [Redundant Connection](https://leetcode.com/problems/redundant-connection/)

### Stretch

- [ ] [Accounts Merge](https://leetcode.com/problems/accounts-merge/)
- [ ] [Smallest String With Swaps](https://leetcode.com/problems/smallest-string-with-swaps/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
