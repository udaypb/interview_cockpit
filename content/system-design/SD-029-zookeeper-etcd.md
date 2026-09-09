---
id: SD-029
tab: system-design
parent: SD-022
kind: topic
label: ZooKeeper / etcd
subtitle: ""
glyph: 🐘
picture: The building's notice board that everyone trusts because only a majority can change it.
tags: [technology, rare]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: []
order: 70
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-09
---
## Memory Hooks

- **Strongly consistent metadata store for coordination** — leader election, service discovery, configuration, distributed locks. Small data, high trust.

## Core Idea

These are consensus-backed key-value stores. They are for control-plane state, deliberately not for application data volume.

## Recognition Signals

- leader election
- cluster membership
- dynamic configuration

## Pitfalls

- Storing high-volume application data in them and destroying the consensus quorum's throughput.

## Practice

- Explain how a service uses etcd for leader election and what happens during a partition.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
