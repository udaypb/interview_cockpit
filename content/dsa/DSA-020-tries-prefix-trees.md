---
id: DSA-020
tab: dsa
parent: DSA-016
kind: topic
label: Tries (Prefix Trees)
subtitle: ""
glyph: 🔠
picture: A hotel where every corridor spells a prefix and every door is one more letter.
tags: [structure]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: [DSA-021, DSA-018]
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: [Word Search II prunes the DFS using the trie — the pairing that makes it tractable., A trie is a tree whose edges are characters rather than child pointers.]
---
## Memory Hooks

- **Prefix, autocomplete, dictionary ⇒ trie.** The word "prefix" in the prompt is the whole signal.
- **Cost is word length, not dictionary size** — lookup is O(L) regardless of how many words you stored. That is the pitch to the interviewer.

## Complexity & Derivation

- **Typical time:** O(L) per insert/search where L is word length.
- **Typical space:** O(total characters stored) across all inserted words.
- **Quick derivation:** Each character is one edge traversal; branching factor affects constants, not the length-based bound.

## Core Idea

A trie shares storage for common prefixes, turning prefix queries into a walk down the tree. It trades memory (a node per character) for prefix-time independence from dictionary size.

## Strategy Cheatcode

- If matching is prefix-based, walk characters as edges; every node represents "all words with this prefix."
- For autocomplete/top results, store ranked candidates at each prefix node or store counts and compute top-k with a heap.
- For route matching and wildcard search, treat parameters or `.` as branching edges and DFS only where the pattern allows flexibility.

## Recognition Signals

- "autocomplete"/"prefix"/"dictionary"/"word search on a board"

## Pitfalls

- Forgetting the end-of-word flag, which makes "app" match when only "apple" was inserted.

## Practice

- Implement Trie
- Design Add and Search Words
- Word Search II
- Design Search Autocomplete System
- Implement HTTP Route Matching for a Web Framework
- Multi-Pattern String Replacement

## Practice Questions

### Core

- [ ] [Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/)
- [ ] [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/)
- [ ] [Word Search II](https://leetcode.com/problems/word-search-ii/)

### Stretch

- [ ] [Replace Words](https://leetcode.com/problems/replace-words/)
- [ ] [Design Search Autocomplete System](https://leetcode.com/problems/design-search-autocomplete-system/)
- [ ] Implement HTTP Route Matching for a Web Framework
- [ ] Multi-Pattern String Replacement

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
