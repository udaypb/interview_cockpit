---
id: DSA-078
tab: dsa
parent: DSA-075
kind: topic
label: Fast Power & Overflow
subtitle: ""
glyph: ⚡
picture: Squaring your way up instead of multiplying one step at a time.
tags: [fundamental, trap]
memory_technique: dual-coding
difficulty: medium
source: foundations
trap: true
links: []
order: 30
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-10
seed_hash: fe00baa028a4
---
## Memory Hooks

- **Exponentiation by squaring: halve the exponent, square the base.** O(log n) instead of O(n) — and it is the same trick behind matrix-power Fibonacci.
- **The overflow traps:** `(l+r)/2` on large ints, `a*b` before the modulo, and `Math.abs(Integer.MIN_VALUE)` returning itself.

## Complexity & Derivation

- **Typical time:** O(log n).
- **Typical space:** O(1) iteratively, O(log n) recursively.
- **Quick derivation:** Squaring removes one bit of the exponent per step, so the loop runs once per bit of n.

## Core Idea

x^n = (x^(n/2))^2 for even n, and x·x^(n−1) for odd, so the exponent loses a bit each step. Recognising the same halving structure over matrices generalises it to linear recurrences.

## Recognition Signals

- "x to the power n"
- "n-th Fibonacci for huge n"
- "modular exponentiation"

## Pitfalls

- Negative exponents — invert the base and negate n, watching for MIN_VALUE.
- Recursing instead of iterating and blowing the stack for huge n.

## Practice

- Pow(x, n) (LC 50)
- Super Pow (LC 372)
- Divide Two Integers (LC 29)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
