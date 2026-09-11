---
id: SD-013
tab: system-design
parent: SD-008
kind: topic
label: Consensus & Coordination
subtitle: ""
glyph: 🗳️
picture: A committee that refuses to act until a majority signs the same page.
tags: [senior-signal]
memory_technique: dual-coding
difficulty: hard
source: distributed-systems
trap: false
links: [SD-033, SD-029, SD-052]
order: 50
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 5231018f0a3f
link_reasons: [Consensus is the heavyweight answer when a cheap conditional write will not do., The systems you actually use rather than implement., "The most common practical use, and the one with the subtle expiry bug."]
---
## Memory Hooks

- **Quorum: W + R > N gives you read-your-writes.** That inequality is worth memorising verbatim.
- **Raft = leader election + replicated log.** You do not implement it; you *use* it (etcd, ZooKeeper) and you must know why you need it: exactly-one leader, agreed order.

## Core Idea

Consensus lets a set of unreliable nodes agree on one value or one ordering despite failures. It costs round trips and requires a majority, so you use it for control-plane decisions (leadership, configuration, locks), not for every data write.

## Recognition Signals

- leader election
- distributed locks
- "how do you guarantee only one worker processes this"

## Pitfalls

- Building a distributed lock on a single Redis node and calling it safe — fencing tokens exist for a reason.

## Practice

- Explain why a lock with a TTL still needs a fencing token.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
