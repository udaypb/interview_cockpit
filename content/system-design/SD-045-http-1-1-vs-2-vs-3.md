---
id: SD-045
tab: system-design
parent: SD-004
kind: topic
label: HTTP/1.1 vs 2 vs 3
subtitle: ""
glyph: 🚦
picture: "One lane, then many lanes on one road, then many lanes on separate roads."
tags: [fundamental, underrated]
memory_technique: dual-coding
difficulty: medium
source: cs-fundamentals
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: custom
---
## Memory Hooks

- **1.1 queues, 2 multiplexes, 3 moves to QUIC** — HTTP/1.1 waits per connection, HTTP/2 shares one TCP connection, HTTP/3 avoids TCP head-of-line blocking with QUIC over UDP.
- **Head-of-line blocking is the memory hook** — if one packet blocks everything behind it, the protocol is paying an ordering tax.

## Core Idea

HTTP/2 solved application-level head-of-line blocking but inherited TCP's: one lost packet stalls every stream. HTTP/3 moves to QUIC so loss on one stream does not block the others, and connection setup folds TLS into the handshake.

## Recognition Signals

- front-end latency questions
- CDN configuration
- mobile/lossy networks

## Pitfalls

- Saying HTTP/2 eliminates head-of-line blocking without the TCP-level caveat.

## Practice

- Explain why HTTP/2 helps far less on a lossy mobile network than on fibre.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
