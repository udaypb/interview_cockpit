---
id: DSA-077
tab: dsa
parent: DSA-075
kind: topic
label: Primes & the Sieve
subtitle: ""
glyph: 🕸️
picture: "Crossing out every second number, then every third, until only primes remain uncrossed."
tags: [fundamental]
memory_technique: dual-coding
difficulty: medium
source: foundations
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: 110bf2a2b5c1
---
## Memory Hooks

- **One prime: trial divide to √n. All primes up to n: sieve.** Choosing trial division inside a loop over n is the classic complexity mistake.
- **Start the inner loop at i*i** — smaller multiples were already crossed off by smaller primes.

## Complexity & Derivation

- **Typical time:** O(n log log n) for all primes to n; O(sqrt n) for one primality test.
- **Typical space:** O(n) bits for the sieve.
- **Quick derivation:** Each composite is crossed off once per distinct prime factor, and that sum converges to n log log n.

## Core Idea

The Sieve of Eratosthenes is O(n log log n) because each composite is crossed off once per distinct prime factor. Trial division is O(√n) per number, which is better only for a single query.

## Recognition Signals

- "count the primes below n"
- "prime factorisation"
- "smallest prime factor"

## Pitfalls

- Sieving with a list of booleans sized n when only √n is needed for a single primality test.

## Practice

- Count Primes (LC 204)
- Ugly Number II (LC 264)
- Perfect Squares (LC 279)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
