---
id: SD-044
tab: system-design
parent: SD-004
kind: topic
label: TCP vs UDP
subtitle: ""
glyph: 📮
picture: "Registered post with signatures, next to a postcard thrown over the fence."
tags: [fundamental]
memory_technique: dual-coding
difficulty: medium
source: cs-fundamentals
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-06
---
## Memory Hooks

- **Ordering and retransmission are the cost, not the benefit, for real-time media.** A late video frame is worse than a lost one — which is why voice, gaming and QUIC choose UDP.

## Core Idea

TCP guarantees ordered, reliable delivery via sequence numbers and retransmission, which introduces head-of-line blocking. UDP gives you datagrams and leaves recovery to the application.

## Recognition Signals

- video/voice
- gaming
- DNS
- "why is QUIC on UDP"

## Pitfalls

- Claiming UDP is "faster" in throughput — it is lower latency under loss, not inherently faster.

## Practice

- Justify the protocol for a video call, a file upload and a DNS lookup.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
