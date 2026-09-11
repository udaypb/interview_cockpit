---
id: DSA-053
tab: dsa
parent: DSA-021
kind: topic
label: Pruning & Duplicate Handling
subtitle: ""
glyph: ✂️
picture: "A maze where you refuse to enter corridors already known to dead-end, and never walk the same fork twice."
tags: [pattern, trap]
memory_technique: dual-coding
difficulty: hard
source: algomonster
trap: true
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 148d6a1e33b3
---
## Memory Hooks

- **Sort first, then skip a sibling equal to the previous one at the same depth.** That one line is how duplicate subsets and permutations are eliminated.
- **Prune before recursing, not after.** Checking the constraint at the top of the child call is what turns TLE into accepted.

## Complexity & Derivation

- **Typical time:** O(branching^depth) before pruning; common families are O(2^n), O(n!), or O(k^n).
- **Typical space:** O(depth) recursion stack plus O(output size) if materialising answers.
- **Quick derivation:** Draw the decision tree: choices per level multiplied across levels gives the upper bound.

## Core Idea

The search tree size is the complexity, so the only real optimisation is not entering branches. Deduplication is a sibling-level rule; pruning is a constraint check moved earlier.

## Recognition Signals

- input contains duplicates
- "combination sum II"
- "permutations II"

## Pitfalls

- Deduping with a set of results at the end — correct but far slower, and interviewers notice.

## Practice

- Subsets II
- Combination Sum II
- Permutations II

## Practice Questions

### Core

- [ ] [Subsets II](https://leetcode.com/problems/subsets-ii/)
- [ ] [Combination Sum II](https://leetcode.com/problems/combination-sum-ii/)
- [ ] [Permutations II](https://leetcode.com/problems/permutations-ii/)

### Stretch

- [ ] [Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
