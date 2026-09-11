---
id: SD-043
tab: system-design
parent: SD-003
kind: topic
label: Thread Pool Sizing & Blocking IO
subtitle: ""
glyph: 🍳
picture: "Cooks standing idle at the pass, all waiting on one slow oven."
tags: [fundamental, trap]
memory_technique: dual-coding
difficulty: hard
source: cs-fundamentals
trap: true
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: d529973cb57e
---
## Memory Hooks

- **CPU-bound ⇒ pool ≈ core count. IO-bound ⇒ far larger, or go async.** Sizing an IO pool by cores is why services sit at 5% CPU and still time out.
- **One slow dependency exhausts the pool and takes down unrelated endpoints.** That is the cascading-failure story interviewers want; bulkheads (separate pools per dependency) are the fix.

## Core Idea

A blocked thread holds memory and a scheduler slot while doing nothing. Little's Law gives the needed concurrency: threads ≈ arrival rate × latency, which is why a 200ms dependency at 500 rps needs ~100 in-flight requests.

## Recognition Signals

- "handle 10k concurrent connections"
- "why is throughput flat while CPU is idle"

## Pitfalls

- Unbounded queues in front of a pool — they convert a fast failure into an invisible latency pile-up.

## Practice

- Compute the pool size for 500 rps at 200ms, then explain what happens at 400ms.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
