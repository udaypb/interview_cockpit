---
id: SD-063
tab: system-design
parent: SD-026
kind: topic
label: Isolation Levels & MVCC
subtitle: ""
glyph: 🪟
picture: "Everyone reading their own photograph of the data, taken the moment they started."
tags: [senior-signal, trap]
memory_technique: dual-coding
difficulty: hard
source: cs-fundamentals
trap: true
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 008a52932e12
---
## Memory Hooks

- **Read committed (the default) does NOT prevent write skew or lost updates.** Two transactions can both read, both decide, and both write.
- **Fixes: SELECT FOR UPDATE, a unique constraint, or SERIALIZABLE.** Name one; "we use transactions" is not an answer.

## Core Idea

MVCC lets readers see a consistent snapshot without blocking writers. The isolation level determines which anomalies remain possible, and the defaults are weaker than most engineers assume.

## Recognition Signals

- double-booking
- balance going negative
- "we wrapped it in a transaction and it still broke"

## Pitfalls

- Assuming a transaction implies serializability.

## Practice

- Construct a write-skew bug and fix it three ways.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
