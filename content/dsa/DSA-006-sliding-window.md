---
id: DSA-006
tab: dsa
parent: DSA-002
kind: topic
label: Sliding Window
subtitle: ""
glyph: 🪟
picture: "A stretchy picture frame sliding along the belt: it grows on the right, snaps in from the left."
tags: [pattern, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: [DSA-005, DSA-007, DSA-015]
order: 40
status: unset
review_count: 0
collapsed: false
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Grow right, shrink left** — always. Right pointer adds; while the window is invalid, left pointer removes. Every sliding window you will ever write is that one loop.
- **Contiguity is the tell** — the word *substring* or *subarray* means contiguous, which means window. The word *subsequence* means skipping is allowed, which means DP.

## Core Idea

A window keeps a running summary of a contiguous range so extending or contracting it is O(1) instead of recomputing the range in O(k). Total work is O(n) because each pointer only ever moves forward.

## Recognition Signals

- "longest/shortest substring such that..."
- "subarray of size k"
- "at most K distinct"

## Pitfalls

- Shrinking with `if` instead of `while` — the window can need several contractions in one step.
- Forgetting to update the answer at the right moment (after shrinking for min-windows, before shrinking for max-windows).

## Practice

- Longest Substring Without Repeating Characters
- Minimum Window Substring
- Longest Repeating Character Replacement
- Sliding Window Maximum

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
