---
id: DSA-044
tab: dsa
parent: DSA-006
kind: topic
label: Variable Window with Counts
subtitle: ""
glyph: 🎚️
picture: "A frame that breathes: it inflates until it breaks a rule, then exhales."
tags: [pattern, high-frequency]
memory_technique: dual-coding
difficulty: hard
source: neetcode
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Two counters, one loop**: a map of what is inside, and how many requirements are currently satisfied. Shrink `while` invalid, not `if`.
- **Record the answer at the right moment** — after shrinking for minimum-length problems, before shrinking for maximum-length ones. Getting this backwards is the classic bug.

## Core Idea

The window carries a running count of its contents plus a "how many constraints are met" scalar, so validity is O(1) to check on every move rather than O(k) to recompute.

## Recognition Signals

- "smallest substring containing all of T"
- "longest with at most K distinct"
- "longest after at most k replacements"

## Pitfalls

- Decrementing a count without also decrementing the satisfied-constraint counter.

## Practice

- Minimum Window Substring
- Longest Repeating Character Replacement
- Longest Substring with At Most K Distinct

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
