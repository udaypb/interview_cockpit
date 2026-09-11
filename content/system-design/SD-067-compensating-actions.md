---
id: SD-067
tab: system-design
parent: SD-036
kind: topic
label: Compensating Actions
subtitle: ""
glyph: ↩️
picture: Every runner in the relay also knows how to run their leg backwards.
tags: [senior-signal]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: a1edbf7054c3
---
## Memory Hooks

- **You cannot roll back another service's database — you can only issue a semantic undo.** Refund, not rollback. Cancel, not delete.
- **Compensations must themselves be idempotent and retryable**, because they fail too.

## Core Idea

A saga replaces atomicity with a sequence of local transactions plus compensations. The system passes through inconsistent intermediate states by design, so the UI must be able to express "in progress".

## Recognition Signals

- booking flows
- checkout across services
- "what if step 3 fails"

## Pitfalls

- No compensation for a step that already sent an email or charged a card.

## Practice

- Design flight+hotel+car booking where the hotel step fails after payment.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
