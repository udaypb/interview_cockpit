---
id: SD-027
tab: system-design
parent: SD-022
kind: topic
label: Stream Processing (Flink) & CDC
subtitle: ""
glyph: 🔁
picture: "A machine on the conveyor that reshapes crates as they pass, and never stops the belt."
tags: [technology, senior-signal]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: [SD-024, SD-021, SD-019]
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: c90aa6d734c5
link_reasons: [The log is the input; the processor is what consumes it., CDC is how the search index stays in sync without dual writes., The same mechanism gives you event-driven cache invalidation.]
---
## Memory Hooks

- **Windowing + watermarks** — you must define what "late data" means, because in a stream there is no such thing as "all the data has arrived".
- **CDC turns your database's write-ahead log into an event stream** — the clean way to keep caches and search indexes in sync without dual writes.

## Core Idea

Stream processors maintain continuous stateful computations over unbounded data with checkpointing for exactly-once effects. CDC removes the dual-write problem by deriving events from the commit log itself.

## Recognition Signals

- real-time aggregation/analytics
- "keep search index in sync"
- fraud detection

## Pitfalls

- Dual writes to database and queue in application code — they will diverge on partial failure.

## Practice

- Explain why dual writes break and how CDC fixes it.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
