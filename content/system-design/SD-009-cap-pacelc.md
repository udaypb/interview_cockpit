---
id: SD-009
tab: system-design
parent: SD-008
kind: topic
label: CAP & PACELC
subtitle: ""
glyph: 🔺
picture: A three-way tug of war where the rope always snaps in the same place.
tags: [fundamental, must-know, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: [SD-010, SD-011]
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 8821378303d3
link_reasons: [CAP names the trade; consistency models are the vocabulary for what you actually chose., Partitions are a fact of replicated systems — that is what makes the P non-optional.]
---
## Memory Hooks

- **Partitions are not optional** — P is a fact of networks, so CAP is really "when the network splits, do you refuse writes (CP) or serve possibly-stale data (AP)?"
- **PACELC is the grown-up version** — *else*, when there is no partition, you still trade Latency against Consistency. That is the trade you make every single day, partition or not.

## Core Idea

CAP is about behaviour during a partition only. The more useful everyday framing is PACELC, because the latency-vs-consistency trade is continuous, not a crisis-only decision.

## Recognition Signals

- "can this be eventually consistent?"
- multi-region designs
- choosing a database

## Pitfalls

- Saying "we pick AP" without naming what the user sees when data is stale — that is the actual design decision.

## Practice

- For a like-count, a bank balance and a seat booking, pick C or A and defend each.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
