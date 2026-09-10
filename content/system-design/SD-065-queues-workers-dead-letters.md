---
id: SD-065
tab: system-design
parent: SD-032
kind: topic
label: "Queues, Workers & Dead Letters"
subtitle: ""
glyph: ☠️
picture: A conveyor with a side bin for parcels that keep jamming the machine.
tags: [operations]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 24da622990e9
---
## Memory Hooks

- **Without a dead-letter queue, one poison message retries forever and blocks the line.** Cap attempts, then divert and alert.
- **Visibility timeout must exceed processing time**, or the same job is handed to a second worker while the first is still running.

## Core Idea

Queues decouple acceptance from execution and give you natural backpressure. The operational contract is delivery semantics, retry limits, and where failures go to be seen.

## Recognition Signals

- background jobs
- "how do you handle a job that keeps failing"

## Pitfalls

- No idempotency in the worker, so redelivery duplicates side effects.

## Practice

- Design a video-encoding pipeline including failure paths and user-visible status.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
