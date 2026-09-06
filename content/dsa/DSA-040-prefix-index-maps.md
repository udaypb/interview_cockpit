---
id: DSA-040
tab: dsa
parent: DSA-004
kind: topic
label: Prefix-Index Maps
subtitle: ""
glyph: 📍
picture: "A map from \"value I saw\" to \"where I saw it\"."
tags: [pattern, underrated]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Store the index, not just the presence.** The moment a problem wants a distance, span, or "the other half of the pair", you need where, not whether.

## Core Idea

Keeping value → index while scanning lets you answer "has the complement appeared, and where?" in one pass, which is the mechanism behind Two Sum and most longest-span problems.

## Recognition Signals

- "return the indices"
- "longest subarray with property X"

## Pitfalls

- Overwriting an earlier index when the problem wants the *first* occurrence.

## Practice

- Two Sum
- Longest Consecutive Sequence
- Contiguous Array

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
