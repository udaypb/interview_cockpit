---
id: SD-010
tab: system-design
parent: SD-008
kind: topic
label: Consistency Models
subtitle: ""
glyph: 📐
picture: "A spectrum dial from \"everyone sees it instantly\" to \"everyone sees it eventually\"."
tags: [fundamental, senior-signal]
memory_technique: dual-coding
difficulty: hard
source: distributed-systems
trap: false
links: [SD-011, SD-019, SD-049]
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 4298a5544d17
link_reasons: [Replication lag is the physical cause of every weak consistency model., "A cache is a replica with no protocol, so it inherits the same staleness questions.", The weakest model users actually notice when it is missing.]
---
## Memory Hooks

- **The useful ladder** — strong (linearizable) → sequential → causal → read-your-writes → eventual. Name the *weakest* model that still satisfies the product requirement; that is the senior move.
- **Read-your-writes is the one users notice** — a user who posts a comment and does not see it assumes the system is broken, even if everyone else is fine.

## Core Idea

Consistency models are contracts about what orderings of reads and writes are observable. Weaker models buy latency and availability; the engineering skill is knowing which weakening the product can actually tolerate.

## Recognition Signals

- "is stale data acceptable"
- replica reads
- multi-region writes

## Pitfalls

- Using "eventual consistency" as a catch-all without specifying the convergence window or conflict resolution.

## Practice

- Explain read-your-writes with a concrete session-affinity or write-timestamp implementation.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
