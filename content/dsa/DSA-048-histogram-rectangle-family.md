---
id: DSA-048
tab: dsa
parent: DSA-015
kind: topic
label: Histogram & Rectangle Family
subtitle: ""
glyph: 🏙️
picture: A city skyline where each building asks how far left and right it can stretch.
tags: [pattern, trap]
memory_technique: dual-coding
difficulty: hard
source: neetcode
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
---
## Memory Hooks

- **A bar can only stretch until a shorter bar stops it** — find the first shorter bar on the left and right; that width times height is the rectangle.
- **Popping is the moment of certainty** — when a shorter bar arrives, the popped bar finally knows its right boundary. The stack already remembers its left boundary.

## Complexity & Derivation

- **Typical time:** O(n).
- **Typical space:** O(n) worst case for the stack.
- **Quick derivation:** Each element is pushed once and popped at most once, so the nested-looking while loop is still linear.

## Core Idea

When a bar is popped, the new top is its left boundary and the current index is its right boundary, so the maximal rectangle through that bar is computable in O(1) at pop time.

## Recognition Signals

- "largest rectangle in histogram"
- "maximal rectangle" in a binary matrix
- "trapping rain water" (stack variant)

## Pitfalls

- Forgetting the sentinel bar of height 0 that drains the stack at the end.

## Practice

- Largest Rectangle in Histogram
- Maximal Rectangle
- Trapping Rain Water

## Practice Questions

### Core

- [ ] [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/)
- [ ] [Maximal Rectangle](https://leetcode.com/problems/maximal-rectangle/)

### Stretch

- [ ] [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
