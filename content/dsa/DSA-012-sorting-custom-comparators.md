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
last_updated: 2026-09-06
---
## Memory Hooks

- **Sorting is a preprocessing step, not an answer** — it costs O(n log n) and buys you order. Always ask what the order buys before paying for it.
- **Stability matters** — when you sort by a second key, stability is what preserves the first. Know whether your language default is stable (Python/Java objects yes, C++ `sort` no).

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
