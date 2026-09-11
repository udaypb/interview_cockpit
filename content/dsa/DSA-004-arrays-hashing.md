---
id: DSA-004
tab: dsa
parent: DSA-002
kind: topic
label: Arrays & Hashing
subtitle: ""
glyph: 🗂️
picture: "A coat-check counter: hand over a value, get back where you last saw it, instantly."
tags: [fundamental, high-frequency]
memory_technique: dual-coding
difficulty: easy
source: neetcode
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: a53ec5a730c2
---
## Memory Hooks

- **Hash = memory of the past** — the moment a problem says "have I seen this before / what index was it at / how many times", you are holding a hash map.
- **Trade space for a pass** — a hash map turns a nested O(n²) scan into one O(n) walk. That trade is the single most common optimisation in the whole interview.

## Complexity & Derivation

- **Typical time:** O(n) for one pass with O(1) expected hash lookups.
- **Typical space:** O(n) worst case for seen values, counts, or grouped buckets.
- **Quick derivation:** Each element is visited once; the hash table replaces an inner scan with expected constant-time lookup/update.

## Core Idea

A hash map buys you O(1) lookup of anything you have already walked past, which collapses "compare every pair" into "compare each item against everything before it, in constant time".

## Recognition Signals

- "two sum" / pair with target
- "duplicate" / "anagram" / "frequency"
- "seen before"
- "group by"

## Pitfalls

- Mutating the key object after insertion.
- Counting with a map when the alphabet is fixed and small — an array of 26 is faster and cleaner.

## Practice

- Two Sum
- Group Anagrams
- Top K Frequent Elements
- Longest Consecutive Sequence

## Practice Questions

### Core

- [ ] [Two Sum](https://leetcode.com/problems/two-sum/)
- [ ] [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/)
- [ ] [Valid Anagram](https://leetcode.com/problems/valid-anagram/)
- [ ] [Group Anagrams](https://leetcode.com/problems/group-anagrams/)
- [ ] [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/)
- [ ] [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)

### Stretch

- [ ] [Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
