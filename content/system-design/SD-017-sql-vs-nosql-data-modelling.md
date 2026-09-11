---
id: SD-017
tab: system-design
parent: SD-016
kind: topic
label: SQL vs NoSQL & Data Modelling
subtitle: ""
glyph: 🧾
picture: "A filing cabinet with strict forms, next to a box of loose folders you can shape however you like."
tags: [fundamental, must-know, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: []
order: 10
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 753c34822fb2
---
## Memory Hooks

- **Model the access patterns, not the entities** — in NoSQL especially, you design the table around the queries you must serve. Write the queries first.
- **"NoSQL scales better" is the wrong answer** — modern Postgres shards and replicates fine. The real reasons are data shape, access pattern and operational model.

## Core Idea

Relational stores give you joins, transactions and flexible querying at the cost of a rigid schema and harder horizontal scaling. Document/wide-column stores give you predictable single-partition performance if and only if your access pattern matches the key design.

## Recognition Signals

- Every design, early — "what does the data look like?"

## Pitfalls

- Denormalising before you have an access pattern that requires it, then fighting update anomalies forever.

## Practice

- Model a feed in Postgres and in DynamoDB; name what the second one gives up.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
