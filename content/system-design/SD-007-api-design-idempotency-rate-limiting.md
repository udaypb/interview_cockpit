---
id: SD-007
tab: system-design
parent: SD-002
kind: topic
label: "API Design, Idempotency & Rate Limiting"
subtitle: ""
glyph: 🔌
picture: "A ticket window with a numbered stub: hand the same stub twice, you still get one ticket."
tags: [fundamental, must-know]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: f37f00dd6dbe
---
## Memory Hooks

- **Idempotency key = the same request twice must not charge twice.** Any payment, order or "create" endpoint in a distributed system needs one, because retries are guaranteed.
- **Token bucket for bursts, leaky bucket for smoothing.** Say which one and why — bursts are usually what you actually want to allow.

## Core Idea

Networks retry. Therefore any non-idempotent write is eventually executed more than once. Idempotency keys, deduplication windows and conditional writes are how you keep at-least-once delivery from becoming double-charging.

## Recognition Signals

- payments/orders
- "what if the client retries"
- "how do you protect the API"

## Pitfalls

- Treating idempotency as a client concern — the server must store and honour the key.

## Practice

- Design a POST /payments endpoint that is safe under arbitrary client retries.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
