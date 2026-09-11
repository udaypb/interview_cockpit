---
id: DSA-065
tab: dsa
parent: DSA-012
kind: topic
label: "Merge Sort: Divide and Merge"
subtitle: ""
glyph: 🧬
picture: Two sorted zipper tracks merging tooth by tooth into one clean chain.
tags: [sorting, divide-and-conquer, stable-sort]
memory_technique: dual-coding
difficulty: medium
source: foundations
trap: false
archived: false
links: [DSA-062, DSA-047]
order: 10
collapsed: false
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
link_reasons: ["The canonical instance of split, solve, combine.", The merge step generalises from two sorted runs to k using a heap.]
---
## Memory Hooks

- **Split until tiny, merge while sorted** — merge sort does not sort by swapping chaos into place; it sorts by making two already-sorted halves and zipping them together.
- **The merge step is the money step** — two pointers walk the halves, always taking the smaller front item. That same zipper is why merge sort powers linked-list sorting and k-way merge.
- **Stable by nature if ties take from the left** — equal items keep their original order when the left half wins ties. That is the comparator detail interviewers like to probe.

## Complexity & Derivation

- **Typical time:** O(n log n).
- **Typical space:** O(n) for arrays; O(log n) recursion stack and O(1) extra node storage for linked-list merge sort.
- **Quick derivation:** There are log n split levels, and every level merges all n items once.

## Core Idea

Merge sort is divide and conquer with a deterministic combine step: sort the left half, sort the right half, then merge two sorted sequences in linear time. It is slower in-place than quicksort for arrays, but predictable, stable, and excellent when sequential access matters.

## Recognition Signals

- "sort a linked list"
- "stable sort"
- "external sort" or data too large to fit in memory
- "merge two sorted arrays/lists" as a subroutine

## Pitfalls

- Forgetting that array merge sort usually needs auxiliary space, even though the time complexity is clean.
- Breaking stability by taking from the right half first when values tie.
- Off-by-one mistakes in split boundaries; test two elements before trusting the recursion.

## Practice

- Implement merge sort on an array.
- Implement merge sort on a linked list using slow/fast split.
- Explain why merge sort is preferred for external sorting.

## Practice Questions

### Core

- [ ] [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/)
- [ ] [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/)

### Medium

- [ ] [Sort List](https://leetcode.com/problems/sort-list/)
- [ ] [Count of Smaller Numbers After Self](https://leetcode.com/problems/count-of-smaller-numbers-after-self/)

### Hard

- [ ] [Reverse Pairs](https://leetcode.com/problems/reverse-pairs/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
