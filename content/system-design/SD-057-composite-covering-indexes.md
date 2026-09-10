---
id: SD-057
tab: system-design
parent: SD-018
kind: topic
label: Composite & Covering Indexes
subtitle: ""
glyph: 🗂️
picture: A phone book sorted by surname then first name — useless if you only know the first name.
tags: [fundamental, trap]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: true
links: []
order: 20
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: f01eb2e98b3a
---
## Memory Hooks

- **An index on (a, b) serves queries on `a` and on `a, b` — never on `b` alone.** Left-prefix rule; this is the most common index misunderstanding in interviews.
- **A covering index answers the query entirely from the index**, skipping the table lookup — that is where the big wins are.

## Core Idea

Composite index column order defines which query shapes it can serve. Including the selected columns lets the engine avoid touching the heap at all.

## Recognition Signals

- "this query is still slow after I added an index"
- query plan discussions

## Pitfalls

- Adding one index per column instead of one correctly ordered composite.

## Practice

- Given three queries, design the minimum set of indexes that serves all of them.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
