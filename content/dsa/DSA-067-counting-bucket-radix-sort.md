---
id: DSA-067
tab: dsa
parent: DSA-012
kind: topic
label: "Counting, Bucket & Radix Sort"
subtitle: ""
glyph: 🪣
picture: "Colored marbles dropping into numbered buckets, then pouring back out in order."
tags: [sorting, linear-time, bounded-key]
memory_technique: dual-coding
difficulty: medium
source: foundations
trap: false
archived: false
links: [DSA-039]
order: 30
collapsed: false
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
link_reasons: [Both replace comparisons with an index into a bounded key range.]
---
## Memory Hooks

- **Beat n log n only when keys are special** — counting, bucket, and radix sorts win by using a bounded range or digit structure. No exploitable key shape, no linear-time magic.
- **Counting sort is a histogram plus prefix positions** — count values, prefix the counts into write positions, then place each item. The prefix step is what turns counts into sorted order.
- **Radix sort is stable counting sort repeated by digit** — stability preserves the work from earlier digits, so each pass layers order instead of destroying it.

## Complexity & Derivation

- **Typical time:** O(n + k) for counting sort; O(d(n + b)) for radix with d digits and base b.
- **Typical space:** O(n + k) for stable counting/radix output and counts.
- **Quick derivation:** You scan n items plus the key range or digit base on each pass; the comparison lower bound does not apply because you are not comparing arbitrary pairs.

## Core Idea

Non-comparison sorts trade generality for speed. They replace pairwise comparisons with direct addressing into counts, buckets, or digit positions, which works only when the key domain is small or structured enough.

## Recognition Signals

- "values are only 0, 1, 2"
- "lowercase letters only"
- "bounded integer range"
- "sort by digits" or fixed-width IDs

## Pitfalls

- Using counting sort when the value range is huge; O(n + k) is bad when k dwarfs n.
- Forgetting that stable placement usually scans from right to left.
- Reaching for bucket sort without a distribution assumption.

## Practice

- Implement stable counting sort.
- Explain why Sort Colors is counting or Dutch-national-flag, not comparison sorting.
- Compare counting sort against a hash frequency map.

## Practice Questions

### Core

- [ ] [Sort Colors](https://leetcode.com/problems/sort-colors/)
- [ ] [Relative Sort Array](https://leetcode.com/problems/relative-sort-array/)

### Medium

- [ ] [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)
- [ ] [Maximum Gap](https://leetcode.com/problems/maximum-gap/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
