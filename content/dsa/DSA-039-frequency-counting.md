---
id: DSA-039
tab: dsa
parent: DSA-004
kind: topic
label: Frequency & Counting
subtitle: ""
glyph: 🔢
picture: "A tally chart on the wall: one stroke per sighting."
tags: [pattern]
memory_technique: dual-coding
difficulty: easy
source: neetcode
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Anagram, duplicate, "k most common" ⇒ count first, compare after.** Counting collapses ordering questions into equality questions.
- **Fixed alphabet ⇒ array, not map.** 26 letters or 128 ASCII: an int array is faster, allocation-free, and easier to diff.

## Core Idea

Building a frequency table is a single O(n) pass that turns "are these the same multiset" and "which appears most" into O(1) comparisons or a heap over at most k distinct keys.

## Recognition Signals

- "anagram"
- "appears more than n/2 times"
- "k most frequent"

## Pitfalls

- Comparing maps by reference instead of contents.

## Practice

- Valid Anagram
- Top K Frequent Elements
- Majority Element

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
