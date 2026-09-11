---
id: DSA-068
tab: dsa
parent: DSA-012
kind: topic
label: Sorting Problem Buckets
subtitle: ""
glyph: 🗂️
picture: "Interview problems filed into trays: easy order, medium greedy, hard comparator traps."
tags: [sorting, practice, high-frequency]
memory_technique: chunking
difficulty: hard
source: leetcode
trap: false
archived: false
links: [DSA-008, DSA-033]
order: 40
collapsed: false
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
link_reasons: [Sorting by start is the single most common reason to sort at all., Sorting is usually what makes the greedy choice visible and provable.]
---
## Memory Hooks

- **Ask what sorting unlocks after it finishes** — merge intervals, sweep events, take greedy earliest finish, compare neighbors, or binary search ordered answers. Sorting is the door, not the room.
- **Easy sorting checks syntax; medium sorting checks the invariant; hard sorting checks the comparator** — bucket the problem by what can go wrong.
- **If the order creates a one-pass proof, you are probably in greedy land** — sorted-by-end, sorted-by-start, sorted-by-height, or sorted-by-ratio all need a reason that this order is safe.

## Complexity & Derivation

- **Typical time:** Usually O(n log n) for the initial sort plus O(n) for the scan.
- **Typical space:** O(1) to O(n), depending on output and sort implementation.
- **Quick derivation:** Price the sort first, then add the linear pass that uses the order.

## Core Idea

Sorting problems cluster by the invariant created by the order. Some orders make adjacent comparisons meaningful, some make interval merging possible, and some make a greedy choice provable.

## Recognition Signals

- "after sorting..."
- "minimum removals/non-overlap"
- "arrange to form largest/smallest"
- "merge or insert intervals"

## Pitfalls

- Sorting by the obvious field instead of the field that proves the greedy choice.
- Forgetting that sorting destroys original indices unless you carry them along.
- Treating the sorted order as the answer without explaining the scan or invariant that follows.

## Practice

- Group sorting questions by why sorting helps, not by problem title.
- For each question, say the invariant created by the order before coding.
- Rehearse one comparator trap where local-looking order must still be transitive.

## Practice Questions

### Easy

- [ ] [Squares of a Sorted Array](https://leetcode.com/problems/squares-of-a-sorted-array/)
- [ ] [Can Make Arithmetic Progression From Sequence](https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/)

### Medium

- [ ] [Merge Intervals](https://leetcode.com/problems/merge-intervals/)
- [ ] [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/)
- [ ] [Meeting Rooms II](https://leetcode.com/problems/meeting-rooms-ii/)

### Hard

- [ ] [The Skyline Problem](https://leetcode.com/problems/the-skyline-problem/)
- [ ] [Count of Range Sum](https://leetcode.com/problems/count-of-range-sum/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
