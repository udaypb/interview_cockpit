---
id: DSA-069
tab: dsa
parent: DSA-004
kind: topic
label: Cyclic Sort & Index-as-Hash
subtitle: ""
glyph: ♻️
picture: "Numbered seats: send every ticket-holder to their own seat and see which seat stays empty."
tags: [pattern, underrated, must-know]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: [DSA-004, DSA-005]
order: 30
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: 565df3d76963
link_reasons: ["The same lookup, except the array index replaces the hash map and costs no space.", Both achieve O(1) space by rearranging the input in place.]
---
## Memory Hooks

- **When values are in the range 1..n, the array IS the hash table.** Place value v at index v−1 and the misplacement tells you the answer — O(n) time, O(1) extra space.
- **The tell is "without extra space" plus a bounded value range.** That combination rules out a hash set and points straight here.

## Complexity & Derivation

- **Typical time:** O(n).
- **Typical space:** O(1) beyond the input.
- **Quick derivation:** Every swap places at least one value at its final index, so at most n swaps occur across the whole pass.

## Core Idea

A bounded value range means each value has a home index, so a single pass of swaps sorts by construction. Whatever is left out of place identifies the missing, duplicated or extra element.

## Recognition Signals

- "find the missing number"
- "first missing positive"
- "find all duplicates"
- "without extra space" + values 1..n

## Pitfalls

- Using a `for` loop with a single increment while swapping — you must re-check the current index after a swap, so use `while`.
- Off-by-one between value v and index v−1.

## Practice

- Missing Number (LC 268)
- First Missing Positive (LC 41)
- Find All Duplicates in an Array (LC 442)
- Set Mismatch (LC 645)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
