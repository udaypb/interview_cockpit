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
links: [DSA-004, DSA-045]
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Range = difference of two prefixes** — sum(i..j) is prefix[j+1] − prefix[i]. That one identity is the entire technique.
- **Prefix + hash = subarray counting** — "how many subarrays sum to k" becomes "how many earlier prefixes equal current − k". This is the trick people miss.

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

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
