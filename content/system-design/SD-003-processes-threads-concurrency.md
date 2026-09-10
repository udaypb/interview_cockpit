---
id: SD-003
tab: system-design
parent: SD-002
kind: topic
label: "Processes, Threads & Concurrency"
subtitle: ""
glyph: 🧵
picture: "One kitchen (process), several cooks (threads) sharing one set of knives — and fighting over them."
tags: [fundamental, must-know]
memory_technique: dual-coding
difficulty: medium
source: cs-fundamentals
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: f93a0ba58cb3
---
## Memory Hooks

- **Process = isolated address space; thread = shared address space.** Every concurrency bug you have ever had comes from that word *shared*.
- **Concurrency is dealing with many things at once; parallelism is doing many things at once.** An async single-threaded server is concurrent and not parallel — that distinction gets asked directly.

## Core Idea

Threads share heap memory, so coordination (locks, atomics, immutability) is required for correctness, and coordination is what limits throughput. Contention, context switches and false sharing are the practical costs.

## Recognition Signals

- "how would you handle 10k concurrent requests"
- thread pool sizing
- anything about race conditions

## Pitfalls

- Sizing a thread pool by CPU count when the workload is IO-bound — you want far more threads, or async IO.
- Assuming a lock is cheap; an uncontended lock is cheap, a contended one is a scheduler round trip.

## Practice

- Explain out loud why a blocking JDBC call inside an async handler destroys throughput.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
