---
id: DSA-012
tab: dsa
parent: DSA-009
kind: topic
label: Sorting & Custom Comparators
subtitle: ""
glyph: 🔤
picture: A librarian who will sort by any rule you can state in one sentence.
tags: [fundamental]
memory_technique: dual-coding
difficulty: easy
source: foundations
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: ed0ad4f3e106
---
## Memory Hooks

- **Sorting is a preprocessing step, not an answer** — it costs O(n log n) and buys you order. Always ask what the order buys before paying for it.
- **Stability matters** — when you sort by a second key, stability is what preserves the first. Know whether your language default is stable (Python/Java objects yes, C++ `sort` no).

## Complexity & Derivation

- **Typical time:** O(n log n) for comparison sort; O(n + k) for counting/radix when key range is bounded.
- **Typical space:** O(1) to O(n), depending on sort stability and language implementation.
- **Quick derivation:** Comparison sorting needs enough comparisons to distinguish n! orders, giving the n log n lower bound.

## Core Idea

Comparison sorts bottom out at O(n log n); counting/radix sorts beat that by exploiting a bounded key range. Most interview value comes from writing the right comparator, not the right sort.

## Recognition Signals

- "k-th largest"
- "sort by X then Y"
- anything where order unlocks a single pass

## Pitfalls

- Non-transitive comparators cause undefined behaviour or crashes, not just wrong answers.

## Practice

- Sort Colors
- Largest Number
- Custom Sort String

## Practice Questions

### Core

- [ ] [Sort Colors](https://leetcode.com/problems/sort-colors/)
- [ ] [Merge Intervals](https://leetcode.com/problems/merge-intervals/)
- [ ] [Largest Number](https://leetcode.com/problems/largest-number/)

### Stretch

- [ ] [Queue Reconstruction by Height](https://leetcode.com/problems/queue-reconstruction-by-height/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
