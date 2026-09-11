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
collapsed: false
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: f9568d91ee93
link_reasons: [Same decision tree; DP applies when those branches overlap and can be memoised., Backtracking is DFS over an implicit tree you generate rather than one handed to you.]
---
## Memory Hooks

- **Choose, explore, un-choose** — three lines around the recursive call. If you forget the un-choose, state leaks into sibling branches and you get baffling duplicates.
- **Prune early or die** — the difference between passing and TLE is almost always a constraint check *before* recursing, not after.

## Complexity & Derivation

- **Typical time:** O(branching^depth) before pruning; common families are O(2^n), O(n!), or O(k^n).
- **Typical space:** O(depth) recursion stack plus O(output size) if materialising answers.
- **Quick derivation:** Draw the decision tree: choices per level multiplied across levels gives the upper bound.

## Core Idea

Backtracking is DFS over a decision tree, building a partial candidate and abandoning branches that cannot extend to a solution. Complexity is the size of the search tree, so pruning is the only real optimisation.

## Strategy Cheatcode

- Name the choices at one position, then write `choose -> recurse -> unchoose`.
- Carry a visited set or mutate the board when reuse is forbidden; undo it on return.
- Prune before recursing: wrong character, out of bounds, duplicate choice, or impossible remaining length.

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

## Practice Questions

### Core

- [ ] [Subsets](https://leetcode.com/problems/subsets/)
- [ ] [Combination Sum](https://leetcode.com/problems/combination-sum/)
- [ ] [Permutations](https://leetcode.com/problems/permutations/)
- [ ] [Word Search](https://leetcode.com/problems/word-search/)

### Stretch

- [ ] [N-Queens](https://leetcode.com/problems/n-queens/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
