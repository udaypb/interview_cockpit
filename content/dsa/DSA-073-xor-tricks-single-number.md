---
id: DSA-073
tab: dsa
parent: DSA-072
kind: topic
label: XOR Tricks & Single Number
subtitle: ""
glyph: ⊕
picture: Everyone pairs off and vanishes; whoever is left standing is the answer.
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-10
seed_hash: c6f1eaf9bd4f
---
## Memory Hooks

- **a ^ a = 0 and a ^ 0 = a.** Those two identities solve the whole family: duplicates annihilate, the unique value survives.
- **Two unique values? Split by a differing bit.** XOR everything to get `a^b`, take its lowest set bit, and partition the array on that bit — now each half has one unique.

## Complexity & Derivation

- **Typical time:** O(n).
- **Typical space:** O(1).
- **Quick derivation:** XOR is associative and self-inverse, so one linear pass cancels every pair regardless of order.

## Core Idea

XOR is addition without carry, making it associative, commutative and self-inverse. That makes it the natural tool for cancelling duplicates and for finding a missing element against a known range.

## Recognition Signals

- "appears once, others twice"
- "missing number"
- "two numbers appear once"

## Pitfalls

- Reaching for XOR when duplicates appear three times — that needs bit-counting mod 3, not XOR.

## Practice

- Single Number (LC 136)
- Single Number II (LC 137)
- Single Number III (LC 260)
- Missing Number (LC 268)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
