---
id: DSA-003
tab: dsa
parent: DSA-002
kind: topic
label: Big-O & Amortised Cost
subtitle: ""
glyph: 📈
picture: "A price tag on every line of code; the loop multiplies the tag, the hash lookup is free."
tags: [complexity, must-know]
memory_technique: dual-coding
difficulty: easy
source: foundations
trap: false
links: []
order: 10
status: green
last_reviewed: 2026-09-08
next_review: 2026-09-29
review_count: 1
review_streak: 1
interval_days: 21
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: a9820adf3f9e
---
## Memory Hooks

- **Read the loops, not the code** — nesting depth is the exponent. One loop n, loop inside loop n², halving loop log n.
- **Amortised ≠ average** — a dynamic array resize is O(n) once every n pushes, so each push *charges* O(1). Say "amortised" out loud in the interview; it signals you know why.

## Complexity & Derivation

- **Typical time:** O(1), O(log n), O(n), O(n log n), O(n^2), or exponential depending on the counted operation.
- **Typical space:** Count explicit containers plus implicit stack depth; output space is usually reported separately.
- **Quick derivation:** Pick the repeated unit, count loop nesting or branching depth, then collapse constants and lower-order terms.

## Core Idea

Complexity is a statement about growth rate as input grows without bound, not about speed on your laptop. Constants and lower-order terms are dropped because they stop mattering at scale — but they matter enormously in production, which is the follow-up question interviewers love.

## Recognition Signals

- Always — state complexity before you write the code, not after

## Pitfalls

- Forgetting the space cost of the recursion stack: a DFS on a skewed tree is O(n) space, not O(1).
- Quoting O(1) for hash operations without noting worst-case O(n) on adversarial collisions.

## Practice

- State time AND space for every solution you write this week, before running it.

## Practice Questions

### Warm-up

- [ ] [Running Sum of 1d Array](https://leetcode.com/problems/running-sum-of-1d-array/)

### Core

- [ ] [Design HashMap](https://leetcode.com/problems/design-hashmap/)
- [ ] [Min Stack](https://leetcode.com/problems/min-stack/)

### Medium

- [ ] [LRU Cache](https://leetcode.com/problems/lru-cache/)

### Drill

- [ ] For any solved problem, state time and auxiliary space before running it.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_

## Review Log

| Date | Marked | Interval | Note |
|------|--------|----------|------|
| 2026-09-08 | green | 21d |  |
