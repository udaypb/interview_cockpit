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
last_updated: 2026-09-06
---
## Memory Hooks

- **Prefix, autocomplete, dictionary ⇒ trie.** The word "prefix" in the prompt is the whole signal.
- **Cost is word length, not dictionary size** — lookup is O(L) regardless of how many words you stored. That is the pitch to the interviewer.

## Core Idea

A trie shares storage for common prefixes, turning prefix queries into a walk down the tree. It trades memory (a node per character) for prefix-time independence from dictionary size.

## Recognition Signals

- "autocomplete"/"prefix"/"dictionary"/"word search on a board"

## Pitfalls

- Forgetting the end-of-word flag, which makes "app" match when only "apple" was inserted.

## Practice

- Implement Trie
- Design Add and Search Words
- Word Search II

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
