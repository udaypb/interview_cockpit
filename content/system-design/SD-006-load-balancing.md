---
id: SD-006
tab: system-design
parent: SD-002
kind: topic
label: Load Balancing
subtitle: ""
glyph: ⚖️
picture: "A maître d' seating diners: round the tables, or to whoever has the fewest guests."
tags: [fundamental]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 2faee8572ba8
---
## Memory Hooks

- **L4 moves packets, L7 reads requests.** L7 can route on path or header and terminate TLS; L4 is faster and dumber.
- **Least-connections beats round-robin when request cost varies** — and in real systems it always varies.

## Core Idea

A load balancer is also your health-check and failure-isolation point. Health checks that only test "process alive" rather than "dependency reachable" are a classic incident cause.

## Recognition Signals

- Every design, at the entry point
- "how do you handle a hot server"

## Pitfalls

- Health checks that pass while the service cannot reach its database, so traffic keeps flowing to a broken node.

## Practice

- Explain how you drain a node for deploy without dropping in-flight requests.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
