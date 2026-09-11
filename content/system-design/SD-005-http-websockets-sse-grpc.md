---
id: SD-005
tab: system-design
parent: SD-002
kind: topic
label: "HTTP, WebSockets, SSE & gRPC"
subtitle: ""
glyph: 📡
picture: "Four phone styles: knock-and-ask, open line both ways, a loudspeaker one way, and a fast private cable."
tags: [fundamental, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 402247f52dd4
---
## Memory Hooks

- **Direction and duration pick the protocol** — client-pull short = HTTP; server-push one-way = SSE; bidirectional long-lived = WebSocket; internal service-to-service = gRPC.
- **SSE is the underrated answer** — for notifications and live feeds it gives you server push over plain HTTP with automatic reconnect, and no sticky-session pain.

## Core Idea

Real-time delivery is a choice about who initiates and how long the connection lives. Long-lived connections move the hard problem to connection state: which server holds this user, and what happens when it dies.

## Recognition Signals

- "live updates"/"chat"/"notifications"/"collaborative editing"

## Pitfalls

- Choosing WebSockets for one-way updates and inheriting sticky sessions and connection-affinity load balancing for no benefit.

## Practice

- For chat, live scores and a progress bar, justify a different protocol for each.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
