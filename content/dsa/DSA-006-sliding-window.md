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
links: [DSA-005, DSA-007, DSA-015, DSA-044]
order: 40
status: unset
review_count: 0
collapsed: false
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 5c18aec35c72
link_reasons: [A window IS two pointers with a rule about what must hold between them., "Both answer range questions; windows when the range moves, prefixes when it is arbitrary.", Sliding window maximum needs a monotonic deque — the window alone cannot track the max., "The general form: this is the grow-right/shrink-left loop with a validity counter."]
---
## Memory Hooks

- **Grow right, shrink left** — always. Right pointer adds; while the window is invalid, left pointer removes. Every sliding window you will ever write is that one loop.
- **Contiguity is the tell** — the word *substring* or *subarray* means contiguous, which means window. The word *subsequence* means skipping is allowed, which means DP.

## Complexity & Derivation

- **Typical time:** O(n) for most windows; O(n log k) if the window uses a heap or balanced tree.
- **Typical space:** O(k) or O(distinct) for the maintained window state.
- **Quick derivation:** The right edge advances n times and the left edge advances at most n times, so the loop is linear.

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

## Practice Questions

### Warm-up

- [ ] [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)

### Core

- [ ] [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/)
- [ ] [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/)
- [ ] [Permutation in String](https://leetcode.com/problems/permutation-in-string/)

### Stretch

- [ ] [Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/)
- [ ] [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
