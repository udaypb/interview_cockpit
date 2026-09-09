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
links: [SD-033, SD-047]
order: 60
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-09
---
## Memory Hooks

- **No distributed transaction across services — use a saga with compensating actions.** Each step has an undo, because you cannot roll back someone else's database.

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
