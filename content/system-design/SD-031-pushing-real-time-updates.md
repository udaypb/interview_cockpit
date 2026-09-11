---
id: SD-031
tab: system-design
parent: SD-030
kind: topic
label: Pushing Real-Time Updates
subtitle: ""
glyph: 📲
picture: "A loudspeaker in every room, wired back to one control desk."
tags: [pattern, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: [SD-005, SD-023, SD-064]
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: ["Protocol choice is the first decision, driven by direction and duration.", Pub/sub plus the connection registry that lets any server reach any user., "The genuinely hard part: knowing which server holds each socket."]
---
## Memory Hooks

- **The hard part is finding the socket** — protocol choice is secondary; you need to know which server holds each user's connection.
- **Registry plus pub/sub is the shape** — registry maps user to connection host; pub/sub carries events to the right host for fan-out.

## Core Idea

Client pulls (polling) are simple and wasteful; server pushes (SSE/WebSocket) are efficient and stateful. At scale you add a pub/sub layer so the publishing service does not need to know where a user is connected.

## Recognition Signals

- chat
- live scores
- notifications
- collaborative editing

## Pitfalls

- Forgetting delivery guarantees when a client is offline — you still need a durable inbox.

## Practice

- Design chat delivery for a user with three devices, one of them offline.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
