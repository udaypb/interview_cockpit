---
id: DSA-075
tab: dsa
parent: DSA-029
kind: topic
label: Math & Number Theory
subtitle: ""
glyph: 🔢
picture: A small toolbox of number facts that turn brute-force loops into one-liners.
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: neetcode
trap: false
links: [DSA-003, DSA-010]
order: 50
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: 222e45ebec3e
link_reasons: [The whole point is recognising the sqrt-n or log-n bound instead of looping to n., Exponentiation by squaring halves the exponent the same way search halves the range.]
---
## Memory Hooks

- **Overflow and precision are the real interview traps**, not the maths. Use long, compare with division instead of multiplication, and never test floats with `==`.
- **Know the four:** GCD by Euclid, primes by sieve, exponentiation by squaring, and modular arithmetic for "answer mod 1e9+7".

## Complexity & Derivation

- **Typical time:** Usually O(log n) or O(sqrt n) rather than O(n).
- **Typical space:** O(1), or O(n) for a sieve table.
- **Quick derivation:** Divisors pair around the square root, and halving the exponent or the operand gives the logarithmic cases.

## Core Idea

Number-theory problems reward recognising a closed form or a bounded search space instead of iterating. The recurring insight is that divisors pair up around the square root, which is why so many loops stop at √n.

## Recognition Signals

- "answer modulo 1e9+7"
- "is it a prime"
- "gcd/lcm"
- "x to the power n"
- "happy number"/digit manipulation

## Pitfalls

- Integer overflow in the intermediate product before the modulo.
- Checking divisors up to n instead of √n.

## Practice

- Pow(x, n) (LC 50)
- Count Primes (LC 204)
- Happy Number (LC 202)
- Excel Sheet Column Number (LC 171)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
