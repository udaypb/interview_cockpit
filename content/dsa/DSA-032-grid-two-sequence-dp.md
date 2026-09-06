---
id: DSA-032
tab: dsa
parent: DSA-030
kind: topic
label: Grid & Two-Sequence DP
subtitle: ""
glyph: 🔲
picture: A spreadsheet where each cell only looks up and to the left.
tags: [pattern]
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

- **Two strings ⇒ 2D table indexed by both lengths.** Edit distance, LCS and regex matching are the same skeleton with different transitions.

## Core Idea

When the state needs two independent positions, the table is 2D and each cell depends on a small constant set of neighbours — usually up, left, and diagonal.

## Recognition Signals

- "longest common subsequence"
- "edit distance"
- "unique paths"
- string-vs-pattern matching

## Pitfalls

- Getting the base row/column wrong — write out the empty-string cases before filling anything.

## Practice

- Unique Paths
- Longest Common Subsequence
- Edit Distance
- Regular Expression Matching

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
