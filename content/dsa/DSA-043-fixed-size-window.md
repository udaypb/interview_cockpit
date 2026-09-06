---
id: DSA-043
tab: dsa
parent: DSA-006
kind: topic
label: Fixed-Size Window
subtitle: ""
glyph: 📐
picture: "A frame welded to width k, sliding one notch at a time."
tags: [pattern]
memory_technique: dual-coding
difficulty: easy
source: algomonster
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Add the entering element, remove the leaving one.** No inner while-loop — that is what makes fixed windows the easy half of the family.

## Core Idea

When k is given, the window never changes size, so each step is one addition and one subtraction and the whole scan is O(n) with O(1) state.

## Recognition Signals

- "subarray of size k"
- "average of every k consecutive"

## Pitfalls

- Recomputing the sum of the window each step, silently making it O(nk).

## Practice

- Maximum Average Subarray I
- Sliding Window Maximum
- Permutation in String

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
