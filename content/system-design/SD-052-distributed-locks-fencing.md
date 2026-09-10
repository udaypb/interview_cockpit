---
id: SD-052
tab: system-design
parent: SD-013
kind: topic
label: Distributed Locks & Fencing
subtitle: ""
glyph: 🔐
picture: "A key with an expiry, and a doorman who checks the number stamped on it."
tags: [senior-signal, trap]
memory_technique: dual-coding
difficulty: hard
source: distributed-systems
trap: true
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 6e9fc5e72521
---
## Memory Hooks

- **A lock with a TTL can expire while the holder is still working (GC pause, slow disk) — two workers then believe they hold it.**
- **Fencing token: the lock hands out a monotonically increasing number, and the resource rejects any write with a lower one.** That is the actual fix; the TTL alone is not.

## Core Idea

Distributed locks are leases, not mutexes, so they are subject to timing assumptions that distributed systems do not guarantee. Wherever possible, replace the lock with a conditional write in the datastore.

## Recognition Signals

- "only one worker should process this"
- cron in a cluster
- inventory decrement

## Pitfalls

- Single-node Redis locks presented as safe; no fencing token on the protected resource.

## Practice

- Explain a lock-expiry data-loss scenario, then fix it with fencing.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
