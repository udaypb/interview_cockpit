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
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **One enters, one leaves** — add the new right element, remove the old left element, update the answer. No inner loop means fixed window.
- **The window size is the invariant** — every line should preserve exactly k items. If the size drifts, the answer you record is from the wrong problem.

## Complexity & Derivation

- **Typical time:** O(n) for most windows; O(n log k) if the window uses a heap or balanced tree.
- **Typical space:** O(k) or O(distinct) for the maintained window state.
- **Quick derivation:** The right edge advances n times and the left edge advances at most n times, so the loop is linear.

## Core Idea

When k is given, the window never changes size, so each step is one addition and one subtraction and the whole scan is O(n) with O(1) state.

## Strategy Cheatcode

- Precompute or maintain the run/window statistic; slide by adding the new right edge and removing the old left edge.
- For adjacent length-k subarrays, look for a run of length at least `2k` or two neighboring increasing runs each contributing `k`.
- If `k` is not fixed, derive the best `k` from run lengths instead of checking every window.

## Recognition Signals

- "subarray of size k"
- "average of every k consecutive"

## Pitfalls

- Recomputing the sum of the window each step, silently making it O(nk).

## Practice

- Maximum Average Subarray I
- Sliding Window Maximum
- Permutation in String
- Adjacent Increasing Subarrays Detection II

## Practice Questions

### Core

- [ ] [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/)
- [ ] [Find All Anagrams in a String](https://leetcode.com/problems/find-all-anagrams-in-a-string/)
- [ ] [Permutation in String](https://leetcode.com/problems/permutation-in-string/)

### Stretch

- [ ] [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/)
- [ ] [Adjacent Increasing Subarrays Detection II](https://leetcode.com/problems/adjacent-increasing-subarrays-detection-ii/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
