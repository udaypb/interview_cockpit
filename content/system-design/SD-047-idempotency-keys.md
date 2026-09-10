---
id: SD-047
tab: system-design
parent: SD-007
kind: topic
label: Idempotency Keys
subtitle: ""
glyph: 🎫
picture: "A numbered cloakroom stub: hand it over twice, you still get one coat."
tags: [must-know, high-frequency]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 18a7d2d83885
---
## Memory Hooks

- **Client generates the key, the server stores the result against it.** Second request with the same key returns the stored response instead of doing the work again.
- **Store the response, not just "seen"** — the retry needs an answer, and it must be the same answer.

## Core Idea

At-least-once delivery is the reality of networks, so exactly-once *effects* are achieved at the application layer by deduplicating on a client-supplied key within a retention window.

## Recognition Signals

- payments
- order creation
- "what if the client retries after a timeout"

## Pitfalls

- A race where two concurrent requests with the same key both pass the check — needs a unique constraint or conditional write, not a read-then-write.

## Practice

- Design POST /payments so that arbitrary retries never double-charge.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
