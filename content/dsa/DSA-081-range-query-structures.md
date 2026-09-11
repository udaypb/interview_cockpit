---
id: DSA-081
tab: dsa
parent: DSA-080
kind: topic
label: Range Query Structures
subtitle: ""
glyph: 📊
picture: "A pyramid of pre-computed totals: each level answers a wider range in one look."
tags: [design, structure]
memory_technique: dual-coding
difficulty: hard
source: algomonster
trap: false
links: [DSA-007, DSA-008]
order: 10
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: 1b9858654be4
link_reasons: [The simpler answer whenever the underlying data never changes., Overlap counting and calendar booking are range queries with updates.]
---
## Memory Hooks

- **Static data ⇒ prefix sums. Data that changes ⇒ segment tree or BIT.** That single fork is the whole decision, and prefix sums are the answer far more often than people expect.
- **Both give O(log n) query AND O(log n) update** — that is the trade you are buying with the extra complexity.

## Complexity & Derivation

- **Typical time:** O(1) query and O(n) update for prefix sums; O(log n) for both with a tree.
- **Typical space:** O(n), or O(4n) for a segment tree array.
- **Quick derivation:** A range decomposes into O(log n) precomputed nested intervals, so neither query nor update touches more than a path.

## Core Idea

Prefix sums answer ranges in O(1) but cost O(n) per update. Tree-shaped structures store partial aggregates over nested intervals so a range decomposes into O(log n) precomputed pieces, keeping updates cheap too.

## Recognition Signals

- "range sum/min/max with updates"
- "count smaller elements to the right"
- "k-th order statistic online"

## Pitfalls

- Building a segment tree when the array never changes — prefix sums are simpler and faster.
- Off-by-one between 1-indexed BIT internals and 0-indexed input.

## Practice

- Range Sum Query - Mutable (LC 307)
- Count of Smaller Numbers After Self (LC 315)
- My Calendar III (LC 732)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
