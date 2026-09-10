---
id: SD-004
tab: system-design
parent: SD-002
kind: topic
label: "Networking: DNS → TCP → TLS → HTTP"
subtitle: ""
glyph: 🌐
picture: "A parcel: address lookup, handshake at the door, sealed envelope, then the letter inside."
tags: [fundamental, must-know]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 90c616eddc67
---
## Memory Hooks

- **Walk the packet** — DNS resolves the name, TCP does a 3-way handshake, TLS adds 1-2 more round trips, then HTTP carries the payload. Each layer costs round trips, and round trips are why latency is geography.
- **TCP vs UDP = guaranteed vs fast.** Ordering and retransmission cost you head-of-line blocking; video and gaming happily drop packets instead.

## Core Idea

Almost all latency in a distributed system is round trips multiplied by distance. Connection reuse (keep-alive), TLS session resumption and CDNs all exist to remove round trips.

## Recognition Signals

- "why is this slow for users in Europe"
- protocol choice questions
- connection pooling

## Pitfalls

- Ignoring TLS handshake cost when proposing a new service hop per request.

## Practice

- Draw the full round-trip timeline for a cold HTTPS request and label every RTT.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
