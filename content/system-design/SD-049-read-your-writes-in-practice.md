---
id: SD-049
tab: system-design
parent: SD-010
kind: topic
label: Read-Your-Writes in Practice
subtitle: ""
glyph: 🪞
picture: Posting a comment and refreshing to find it missing — the bug users always report.
tags: [senior-signal]
memory_technique: dual-coding
difficulty: hard
source: distributed-systems
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-09
---
## Memory Hooks

- **Three implementations: pin the session to the primary for N seconds, route by a write timestamp, or read from the cache you just wrote.** Naming a concrete mechanism is the senior answer.

## Core Idea

Replication lag means a read served by a follower may predate your own write. Read-your-writes is the weakest model that keeps the UI honest, and it is usually enough — full linearizability is rarely required.

## Recognition Signals

- read replicas
- "user says their update did not save"
- multi-region reads

## Pitfalls

- Pinning every user to the primary and destroying the point of having replicas.

## Practice

- Fix a stale-profile bug three different ways and compare their cost.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
