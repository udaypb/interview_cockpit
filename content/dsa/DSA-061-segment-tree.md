---
id: DSA-061
tab: dsa
parent: DSA-081
kind: topic
label: Segment Tree
subtitle: ""
glyph: 🌲
picture: "A binary tree over a range of indices; each node owns the answer for its slice, merged from its two children."
tags: [pattern]
memory_technique: dual-coding
difficulty: hard
source: algomonster
trap: false
links: [DSA-007, DSA-045]
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
link_reasons: [Prefix sums are the static version; a segment tree is the upgrade once values change., Both turn a range problem into nested intervals or events instead of a scan.]
---
## Memory Hooks

- **Prefix sums freeze; segment trees flex** — reach for this the moment a problem needs range queries *and* point/range updates. Prefix sums answer "sum so far" but break the instant a value changes; segment trees keep O(log n) for both.
- **Build once, query/update in log n** — every node stores the merged answer (sum/min/max) of its range; updates ripple up, queries walk down.

## Complexity & Derivation

- **Typical time:** O(n) to build, O(log n) per point/range update or query.
- **Typical space:** O(n), commonly up to 4n slots for an array-backed tree.
- **Quick derivation:** Each query/update descends one root-to-leaf path or visits a bounded number of nodes per level across log n levels.

## Core Idea

Precompute a balanced tree where each node summarizes a contiguous range; because any query range decomposes into O(log n) node ranges, both updates and queries cost O(log n) instead of O(n).

## Recognition Signals

- "range sum/min/max query," combined with "update a value" — the update is the tell that rules out plain prefix sums
- "range module," "count of intervals covering a point," repeated over many queries

## Pitfalls

- Off-by-one errors in the range split (`mid`, `mid+1`) are the most common bug — always test with a 1-element and 2-element range by hand.
- Don't reach for this if the array is static (no updates) — prefix sums are simpler and sufficient.

## Practice

- Range Sum Query - Mutable
- Range Module (LC 715)
- Count of Smaller Numbers After Self

## My Notes

_(empty — write your own explanation here; the generation effect is real)_

## Practice Questions

### Core

- [ ] [Range Sum Query - Mutable](https://leetcode.com/problems/range-sum-query-mutable/)
- [ ] [Count of Smaller Numbers After Self](https://leetcode.com/problems/count-of-smaller-numbers-after-self/)

### Stretch

- [ ] [My Calendar III](https://leetcode.com/problems/my-calendar-iii/)
