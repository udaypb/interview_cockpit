---
id: DSA-015
tab: dsa
parent: DSA-009
kind: topic
label: Stacks & Monotonic Stack
subtitle: ""
glyph: 🥞
picture: A stack of plates where you refuse to put a bigger plate on a smaller one — so you pop until you can.
tags: [pattern, underrated]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: []
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **"Next greater / next smaller" ⇒ monotonic stack.** No exceptions worth remembering. The stack holds indices still waiting for their answer.
- **What you pop is what you answer** — the moment an element is popped, the current element is its answer. That reframing makes the code write itself.

## Core Idea

Keeping the stack sorted means each element is pushed once and popped once, so an apparently O(n²) "look right until you find something bigger" becomes amortised O(n).

## Recognition Signals

- "next greater element"
- "warmer temperature"
- "largest rectangle in histogram"
- valid parentheses

## Pitfalls

- Storing values instead of indices when the answer needs a distance.
- Forgetting to drain the leftover stack after the main loop.

## Practice

- Valid Parentheses
- Daily Temperatures
- Next Greater Element II
- Largest Rectangle in Histogram
- Min Stack

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
