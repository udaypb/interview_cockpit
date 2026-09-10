---
id: DSA-002
tab: dsa
parent: DSA-001
kind: branch
label: Room 1 · Linear Scans
subtitle: Sorted? Contiguous? Seen-before?
glyph: ➡️
picture: "A conveyor belt: you may walk along it, but you may never walk back to the start."
acronym: Sorted? Contiguous? Seen-before?
tags: [room]
memory_technique: chunking
source: seed
order: 10
walk_order: 1
status: unset
review_count: 0
collapsed: false
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 66886907e5c5
---
## Memory Hooks

- **Acronym** — Sorted? Contiguous? Seen-before?
- **Picture** — A conveyor belt: you may walk along it, but you may never walk back to the start.
- **Walk the room** — You walk the belt with one hand (hash), then two hands (two pointers), then a stretchy frame (window), then a running tally (prefix), then you tidy the overlapping boxes (intervals).

## Complexity & Derivation

- **Typical time:** O(n) to O(n log n), depending on whether sorting is required before the scan.
- **Typical space:** O(1) for pointer scans, O(k) to O(n) when counts, seen sets, or prefix maps are carried.
- **Quick derivation:** Linear rooms win by making every index enter and leave the maintained state a bounded number of times.

## Core Idea

This room groups 6 topics. Chunking works because working memory holds only a handful of slots — one room is one slot.

## Practice Questions

### Core

- [ ] [Two Sum](https://leetcode.com/problems/two-sum/)
- [ ] [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/)
- [ ] [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/)

### Medium

- [ ] [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/)
- [ ] [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)

### Hard

- [ ] [Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/)

## Contents

- Big-O & Amortised Cost
- Arrays & Hashing
- Two Pointers
- Sliding Window
- Prefix Sums & Difference Arrays
- Intervals

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
