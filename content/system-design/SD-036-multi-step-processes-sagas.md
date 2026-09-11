---
id: SD-036
tab: system-design
parent: SD-030
kind: topic
label: Multi-Step Processes & Sagas
subtitle: ""
glyph: 🪜
picture: A relay race where every runner also knows how to run backwards.
tags: [pattern, senior-signal]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: [SD-033, SD-047, SD-067]
order: 60
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: [Each step still needs its own concurrency control locally., "Saga steps are retried, so every step must be safe to repeat.", The undo half — you cannot roll back another service's database.]
---
## Memory Hooks

- **No magic rollback across services** — once another service commits, you need a compensating action, not a pretend distributed transaction.
- **A saga is a business workflow with undo steps** — reserve inventory, charge payment, create shipment; if step three fails, steps one and two need explicit repair.

## Core Idea

Long multi-service workflows are coordinated by orchestration (a central workflow engine like Temporal) or choreography (services react to events). Orchestration is easier to reason about and debug; choreography couples less but is harder to trace.

## Recognition Signals

- checkout/booking flows
- order fulfilment
- anything spanning 3+ services

## Pitfalls

- Assuming two-phase commit is available across microservices.

## Practice

- Design a trip booking (flight + hotel + car) where the hotel step fails.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
