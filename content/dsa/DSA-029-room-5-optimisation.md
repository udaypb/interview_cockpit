---
id: DSA-029
tab: dsa
parent: DSA-001
kind: branch
label: Room 5 · Optimisation
subtitle: "State, transition, base case"
glyph: 🧠
picture: "A notebook of answers you already worked out, so you never solve the same subproblem twice."
acronym: "State, transition, base case"
tags: [room]
memory_technique: elaborative-interrogation
source: seed
order: 50
walk_order: 5
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 367ce1297800
---
## Memory Hooks

- **Acronym** — State, transition, base case
- **Picture** — A notebook of answers you already worked out, so you never solve the same subproblem twice.
- **Walk the room** — You write down what you already solved (memoisation), then fill the table bottom-up (tabulation), then discover some problems need no table at all because greed happens to work.

## Complexity & Derivation

- **Typical time:** O(states * transition_cost) for DP; O(n log n) or O(n) for many greedy patterns.
- **Typical space:** O(states), often reducible when only the previous row/state is needed.
- **Quick derivation:** DP counts the table cells; greedy counts the sorting/sweep and separately justifies why local choices are enough.

## Core Idea

This room groups 2 topics. Chunking works because working memory holds only a handful of slots — one room is one slot.

## Practice Questions

### Core

- [ ] [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/)
- [ ] [House Robber](https://leetcode.com/problems/house-robber/)
- [ ] [Coin Change](https://leetcode.com/problems/coin-change/)

### Medium

- [ ] [Jump Game](https://leetcode.com/problems/jump-game/)

### Hard

- [ ] [Edit Distance](https://leetcode.com/problems/edit-distance/)

## Contents

- DP Foundations: State & Transition
- Greedy

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
