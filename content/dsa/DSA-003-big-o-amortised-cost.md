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
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Read the loops, not the code** — nesting depth is the exponent. One loop n, loop inside loop n², halving loop log n.
- **Amortised ≠ average** — a dynamic array resize is O(n) once every n pushes, so each push *charges* O(1). Say "amortised" out loud in the interview; it signals you know why.

## Core Idea

Complexity is a statement about growth rate as input grows without bound, not about speed on your laptop. Constants and lower-order terms are dropped because they stop mattering at scale — but they matter enormously in production, which is the follow-up question interviewers love.

## Recognition Signals

- Always — state complexity before you write the code, not after

## Pitfalls

- Forgetting the space cost of the recursion stack: a DFS on a skewed tree is O(n) space, not O(1).
- Quoting O(1) for hash operations without noting worst-case O(n) on adversarial collisions.

## Practice

- State time AND space for every solution you write this week, before running it.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
