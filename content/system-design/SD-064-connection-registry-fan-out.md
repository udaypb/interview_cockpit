---
id: SD-064
tab: system-design
parent: SD-031
kind: topic
label: Connection Registry & Fan-out
subtitle: ""
glyph: 🗼
picture: A switchboard that knows which operator is holding each caller's line.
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
seed_hash: dd00d30e1cab
---
## Memory Hooks

- **The hard part is "which server holds this user's socket?"** A registry (Redis) plus a pub/sub bus lets any server publish to any user without knowing where they are.
- **Offline users need a durable inbox** — push is not delivery. Store, then push, then let the client reconcile on reconnect.

## Core Idea

Long-lived connections make servers stateful. Externalising the mapping and broadcasting over pub/sub keeps servers replaceable and avoids sticky-routing every publisher.

## Recognition Signals

- chat
- multi-device delivery
- "what happens when a server holding 50k sockets dies"

## Pitfalls

- Fan-out to a million followers synchronously on the write path.

## Practice

- Design delivery for a user with three devices, one offline for a day.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
