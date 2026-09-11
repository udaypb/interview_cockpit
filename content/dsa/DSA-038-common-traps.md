---
id: DSA-038
tab: dsa
parent: DSA-034
kind: topic
label: Common Traps
subtitle: ""
glyph: ⚠️
picture: "A red-flagged minefield map: the same six mines blow up the same candidates every week."
tags: [trap, must-know]
memory_technique: dual-coding
difficulty: medium
source: execution
trap: true
links: [DSA-003, DSA-052, DSA-053]
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: [Most traps here are complexity mistakes rather than logic mistakes., The local-check BST bug is the single most common wrong answer in the tree family., "Forgetting to un-choose, or to skip equal siblings, is the classic backtracking trap."]
---
## Memory Hooks

- **The six recurring failures have names** — overflow mid, off-by-one bounds, mutating while iterating, shallow-copying backtracking state, missing visited, assuming sorted input. Say the checklist before submitting.
- **Most bugs are boundary bugs** — empty, one item, two items, duplicates, negatives, and "already sorted" expose more mistakes than a big happy-path test.

## Complexity & Derivation

- **Typical time:** Trap-dependent; the common failure is accidentally adding a nested scan, repeated copy, or unbounded recursion.
- **Typical space:** Trap-dependent; watch implicit copies, slices, recursion stacks, and retained visited state.
- **Quick derivation:** When debugging complexity, search for work repeated per element or per recursion branch that could have been cached or moved outside.

## Core Idea

The same small set of mistakes accounts for most failed on-sites. Making them visually distinct here is deliberate — the isolation effect means a flagged oddity is recalled far more reliably than a bullet in a list.

## Recognition Signals

- Check this node before every mock interview

## Pitfalls

- Reading this list once and assuming it is now internalised — it needs the same spaced review as everything else.

## Practice

- Before each mock, read this node aloud. Track which trap you actually hit.

## Practice Questions

### Core

- [ ] [Binary Search](https://leetcode.com/problems/binary-search/)
- [ ] [Subsets II](https://leetcode.com/problems/subsets-ii/)
- [ ] [Number of Islands](https://leetcode.com/problems/number-of-islands/)

### Medium

- [ ] [Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)

### Hard

- [ ] [First Missing Positive](https://leetcode.com/problems/first-missing-positive/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
