---
id: SD-019
tab: system-design
parent: SD-016
kind: topic
label: Caching Strategies
subtitle: ""
glyph: ⚡
picture: A hot desk by the door holding the twenty files everyone keeps asking for.
tags: [fundamental, must-know, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: [SD-034, SD-023, SD-010, SD-059]
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 32cf45a35c01
link_reasons: [Caching is the highest-leverage read-scaling layer after indexing., "The default implementation, and its data structures shape what you can cache.", Every cache decision is a staleness decision., How caching fails precisely when load is highest.]
---
## Memory Hooks

- **Cache-aside is the default** — read cache, miss, read DB, write cache. Write-through and write-behind exist but you must justify them.
- **Invalidation is the hard half** — TTL is the blunt tool, explicit invalidation is precise and fragile. "There are only two hard problems" is a joke because it is true.

## Core Idea

Caching converts repeated expensive reads into cheap ones by accepting bounded staleness. The failure modes to name are stampede (many misses at once — mitigate with request coalescing or jittered TTLs), hot keys, and cold-start after deploy.

## Recognition Signals

- read-heavy workloads
- "how do you get p99 down"
- CDN questions

## Pitfalls

- Caching per-user data in a shared CDN layer.
- Uniform TTLs causing synchronised mass expiry.

## Practice

- Design cache invalidation for a profile page updated by both the user and an admin tool.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
