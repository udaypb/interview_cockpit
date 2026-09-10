---
id: SD-068
tab: system-design
parent: SD-040
kind: topic
label: Estimation Walkthrough
subtitle: ""
glyph: ✏️
picture: "The back of an envelope with four numbers on it, done out loud in ninety seconds."
tags: [framework, must-know]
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
seed_hash: "035648883174"
---
## Memory Hooks

- **DAU × actions/day ÷ 86,400 = average RPS; peak is 3-5×.** Then bytes/record × records/day × retention × replication = storage.
- **Round aggressively and say you are rounding.** 100k seconds/day is close enough to 86,400 and keeps the arithmetic speakable.

## Core Idea

Capacity maths converts a vague scale statement into the numbers that justify every later decision — whether you shard, how many cache nodes, whether one Postgres would do.

## Recognition Signals

- Right after requirements, and again before choosing a datastore

## Pitfalls

- Designing for average load.
- Forgetting replication triples storage.

## Practice

- 10M DAU photo app: compute peak RPS and yearly storage in under two minutes.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
