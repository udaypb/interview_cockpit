---
id: SD-037
tab: system-design
parent: SD-030
kind: topic
label: Proximity & Geospatial
subtitle: ""
glyph: 📍
picture: "A map cut into tiles, so \"near me\" means \"this tile and its neighbours\"."
tags: [pattern]
memory_technique: dual-coding
difficulty: hard
source: hellointerview
trap: false
links: [SD-018, SD-023]
order: 70
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: custom
link_reasons: [A geospatial index is just an index with a space-filling key., Its geo commands are the quickest production answer for radius search.]
---
## Memory Hooks

- **Turn 2D space into searchable prefixes** — geohash, S2, and quadtrees make nearby coordinates share indexable cells.
- **Search the cell plus neighbors** — boundaries are the trap: the closest point may live just across the cell edge, so always check adjacent cells.

## Core Idea

Spatial indexes map nearby points to nearby keys so proximity search becomes a prefix or range query. Edge cases at tile boundaries are handled by also searching neighbouring tiles.

## Recognition Signals

- "find drivers near me"
- ride hailing
- restaurant search
- delivery ETA

## Pitfalls

- Ignoring boundary effects — the nearest driver may be one metre over a tile edge.

## Practice

- Design driver-matching for Uber, including how driver locations are updated and expired.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
