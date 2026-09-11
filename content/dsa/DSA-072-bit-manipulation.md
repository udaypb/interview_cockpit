---
id: DSA-072
tab: dsa
parent: DSA-029
kind: topic
label: Bit Manipulation
subtitle: ""
glyph: 🔟
picture: "A row of light switches you flip, mask off, and read as one number."
tags: [pattern, must-know]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: [DSA-030, DSA-075]
order: 40
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: b58054453161
link_reasons: [A bitmask is how a set becomes a DP state you can index., Both are arithmetic tricks that replace loops with closed forms.]
---
## Memory Hooks

- **The four moves:** `x & 1` reads the last bit, `x >> 1` drops it, `x & (x-1)` clears the lowest set bit, `x ^ x = 0` cancels pairs. Almost every bit problem is those four.
- **XOR is the pair-canceller.** If everything appears twice except one thing, XOR the whole array and the survivor is your answer — O(n) time, O(1) space.

## Complexity & Derivation

- **Typical time:** O(1) per bit operation; O(number of bits) to scan a word.
- **Typical space:** O(1).
- **Quick derivation:** A machine word is fixed width, so masking and shifting are single instructions regardless of value.

## Core Idea

Integers are fixed-width bit vectors, so set membership over a small universe becomes a single machine word: union is OR, intersection is AND, toggle is XOR, and "is member" is a shift plus AND. That is why bitmasks make exponential subset enumeration cheap.

## Recognition Signals

- "single number"
- "count set bits"
- "without using + or -"
- "subsets of at most ~20 items"
- powers of two

## Pitfalls

- Right-shifting a negative number — arithmetic shift keeps the sign bit and loops forever in a naive counter; use unsigned shift or mask.
- Assuming 32 bits in Python, where ints are arbitrary precision.

## Practice

- Single Number (LC 136)
- Number of 1 Bits (LC 191)
- Counting Bits (LC 338)
- Sum of Two Integers (LC 371)
- Reverse Bits (LC 190)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
