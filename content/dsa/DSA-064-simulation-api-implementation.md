---
id: DSA-064
tab: dsa
parent: DSA-080
kind: topic
label: Simulation & API Implementation
subtitle: ""
glyph: 🧪
picture: A tiny test bench where inputs arrive one at a time and every rule is made executable.
tags: [implementation, google]
memory_technique: dual-coding
difficulty: medium
source: google-interview
trap: false
links: [DSA-003, DSA-037, DSA-060]
order: 30
status: unset
review_count: 0
created: 2026-09-08
last_updated: 2026-09-11
link_reasons: ["These are graded on bookkeeping, so state the cost of each operation explicitly.", "Simulation bugs are off-by-one and ordering bugs, which only dry-running catches.", Both start by reading the required methods and their complexity targets.]
---
## Memory Hooks

- **Turn English rules into state variables first** — current index, current time, chosen format, pending queue, or emitted rows. If the state is unnamed, the implementation drifts.
- **APIs are invariants in disguise** — every method call should preserve one simple truth, like "favorites are yielded once" or "missing object keys become blank cells."
- **Simulation bugs hide at boundaries** — first event, last event, empty input, tie time, and repeated value are the tests that expose the flaw.

## Complexity & Derivation

- **Typical time:** O(n) to O(n log n), depending on whether events must be sorted or managed with a heap.
- **Typical space:** O(n) for emitted output, queued events, seen sets, or key maps.
- **Quick derivation:** Count each input item once, then add the cost of any ordering structure: sorting is O(n log n), heap operations are O(log n), hash lookups are expected O(1).

## Core Idea

Some senior interview questions are not a named algorithm as much as disciplined implementation: define the state, encode the rules, preserve invariants after every operation, and test edge cases before optimising.

## Strategy Cheatcode

- Write the state model first: inputs, stored fields, output shape, and invariant after each operation.
- Turn rules into ordered phases: validate, update state, emit output. Keeping that order stable prevents edge-case drift.
- Create tests from boundaries, not examples: empty input, one item, repeated item, missing field, tie time, and final flush.

## Recognition Signals

- "implement a function/class/API"
- "simulate arrivals/events"
- "preserve order while removing duplicates"
- "convert one structured representation into another"

## Pitfalls

- Coding from examples without first naming the invariant.
- Letting output formatting logic leak into core state updates.
- Forgetting that "same order" often means relative order within each source sequence, not global sorting.

## Practice

- Create a License Plate Generator
- Traffic Light Controlled Intersection
- Array of Objects to Matrix
- Minimum Number of Binary Questions to Identify an Object
- Photo Album Iterator with Favourites First

## My Notes

_(empty — write your own explanation here; the generation effect is real)_

## Practice Questions

### Core

- [ ] Create a License Plate Generator
- [ ] [Traffic Light Controlled Intersection](https://leetcode.com/problems/traffic-light-controlled-intersection/)
- [ ] [Array of Objects to Matrix](https://leetcode.com/problems/array-of-objects-to-matrix/)
- [ ] Photo Album Iterator with Favourites First

### Stretch

- [ ] Minimum Number of Binary Questions to Identify an Object
