---
id: DSA-007
tab: dsa
parent: DSA-002
kind: topic
label: Prefix Sums & Difference Arrays
subtitle: ""
glyph: 🧮
picture: A running receipt total; any range costs one subtraction of two receipts.
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: [DSA-004, DSA-045, DSA-081]
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: fc6db9a6c2fa
link_reasons: [Counting subarrays needs a hash map of previously seen prefix values., "A difference array is a sweep in disguise: +1 at start, -1 at end, then accumulate.", Prefix sums are the static case; when the data changes you graduate to a tree.]
---
## Memory Hooks

- **Range = difference of two prefixes** — sum(i..j) is prefix[j+1] − prefix[i]. That one identity is the entire technique.
- **Prefix + hash = subarray counting** — "how many subarrays sum to k" becomes "how many earlier prefixes equal current − k". This is the trick people miss.

## Complexity & Derivation

- **Typical time:** O(n) to build; O(1) per range query or range update marker.
- **Typical space:** O(n) for the prefix or difference array; O(n) more if a prefix-count map is needed.
- **Quick derivation:** Pay once to store cumulative state, then any range becomes subtraction of two stored boundaries.

## Core Idea

Precomputing cumulative totals turns every range query from O(n) into O(1), at the cost of one O(n) build. The difference-array inverse does the same for range *updates*.

## Recognition Signals

- "sum of subarray"
- "count subarrays equal to k"
- many range queries on static data
- 2D "sum of submatrix"

## Pitfalls

- Off-by-one in the prefix offset — always build prefix of length n+1 with prefix[0]=0.
- Forgetting to seed the hash map with {0: 1} in the counting variant.

## Practice

- Subarray Sum Equals K
- Range Sum Query 2D
- Product of Array Except Self

## Practice Questions

### Core

- [ ] [Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/)
- [ ] [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)
- [ ] [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/)

### Stretch

- [ ] [Range Sum Query 2D - Immutable](https://leetcode.com/problems/range-sum-query-2d-immutable/)
- [ ] [Corporate Flight Bookings](https://leetcode.com/problems/corporate-flight-bookings/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
