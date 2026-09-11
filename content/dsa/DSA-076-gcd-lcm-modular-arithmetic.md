---
id: DSA-076
tab: dsa
parent: DSA-075
kind: topic
label: "GCD, LCM & Modular Arithmetic"
subtitle: ""
glyph: ➗
picture: Euclid swapping a rectangle for its remainder until nothing is left over.
tags: [fundamental]
memory_technique: dual-coding
difficulty: medium
source: foundations
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: 77d9a366021b
---
## Memory Hooks

- **gcd(a,b) = gcd(b, a mod b)** — three lines, O(log min(a,b)). And **lcm(a,b) = a / gcd(a,b) * b** — divide *first* or you overflow.
- **Take the modulo at every step, not at the end.** `(a*b) % m` needs `((a%m) * (b%m)) % m` to stay in range.

## Complexity & Derivation

- **Typical time:** O(log min(a, b)) for gcd.
- **Typical space:** O(1) iteratively.
- **Quick derivation:** Each Euclid step replaces the pair with (b, a mod b), which shrinks at least as fast as Fibonacci, giving log steps.

## Core Idea

Euclid works because any common divisor of a and b also divides their remainder, so the pair shrinks fast without factorising. Modular arithmetic distributes over addition and multiplication, which is what makes step-wise reduction valid.

## Recognition Signals

- "reduce the fraction"
- "answer mod 1e9+7"
- "cycle length"/"repeating pattern"

## Pitfalls

- `a * b / gcd` overflowing before the division.
- Negative results from `%` in C++/Java — normalise with `((x % m) + m) % m`.

## Practice

- Greatest Common Divisor of Strings (LC 1071)
- Fraction to Recurring Decimal (LC 166)
- Water and Jug Problem (LC 365)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
