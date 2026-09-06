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
links: [SD-005, SD-023]
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Connection state is the hard part, not the protocol.** You need a registry of which server holds which user's connection, and a pub/sub bus so any server can reach any user.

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
