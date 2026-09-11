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
last_updated: 2026-09-11
seed_hash: custom
---
## Memory Hooks

- **Two strings means a 2D table of prefixes** — cell `dp[i][j]` answers "what can I do with the first i chars and first j chars?" Edit distance, LCS, and regex matching all wear this skeleton.
- **Match moves diagonal; skip moves sideways or down** — diagonal consumes both inputs, horizontal/vertical consumes one. Draw the arrows before writing the recurrence.

## Complexity & Derivation

- **Typical time:** O(rows * cols) or O(lenA * lenB).
- **Typical space:** O(rows * cols), often reducible to one row/column if reconstruction is not needed.
- **Quick derivation:** Every cell depends on a fixed set of neighboring cells, so one fill of the matrix gives the bound.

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

## Practice Questions

### Core

- [ ] [Unique Paths](https://leetcode.com/problems/unique-paths/)
- [ ] [Minimum Path Sum](https://leetcode.com/problems/minimum-path-sum/)
- [ ] [Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/)

### Stretch

- [ ] [Edit Distance](https://leetcode.com/problems/edit-distance/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
