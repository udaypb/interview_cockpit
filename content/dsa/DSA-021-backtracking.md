---
id: DSA-021
tab: dsa
parent: DSA-016
kind: topic
label: Backtracking
subtitle: ""
glyph: 🚪
picture: A maze where you chalk the path behind you and rub it out as you retreat.
tags: [pattern, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: [DSA-030, DSA-018]
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Choose, explore, un-choose** — three lines around the recursive call. If you forget the un-choose, state leaks into sibling branches and you get baffling duplicates.
- **Prune early or die** — the difference between passing and TLE is almost always a constraint check *before* recursing, not after.

## Core Idea

Backtracking is DFS over a decision tree, building a partial candidate and abandoning branches that cannot extend to a solution. Complexity is the size of the search tree, so pruning is the only real optimisation.

## Recognition Signals

- "all combinations/permutations/subsets"
- "generate every valid..."
- "N-Queens"/"sudoku"

## Pitfalls

- Appending the mutable partial list instead of a copy — every result ends up identical.
- Duplicate results when the input has repeats: sort first, then skip equal siblings.

## Practice

- Subsets
- Permutations
- Combination Sum
- Word Search
- N-Queens

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
