---
id: DSA-001
tab: dsa
parent: 
kind: root
label: DSA & Algorithms
subtitle: Six rooms. Walk them in order.
glyph: 🧩
picture: A six-room workshop; each room holds one family of tools and you always enter from the left.
acronym: Scan · Search · Recurse · Traverse · Optimise · Perform · Compose
tags: [root]
memory_technique: method-of-loci
source: seed
order: 0
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 3334015bfe9f
---
## Memory Hooks

- **Seven rooms, one verb each** — 1 **Scan** (linear), 2 **Search** (ordered), 3 **Recurse** (structures), 4 **Traverse** (graphs), 5 **Optimise** (DP, greedy, bits, maths), 6 **Perform** (interview execution), 7 **Compose** (design). Rooms 1-5 and 7 hold the material; room 6 is how you deliver it, so you can step into it any time.
- **The one question** — before any code: *what does the input shape let me throw away?* Sorted lets you throw away half. Contiguous lets you throw away the left edge. A visited set lets you throw away repeats. Values in 1..n let you throw away the hash map. Every pattern in here is an answer to that question.
- **Start at the Signal Table** — Room 6 holds a single card mapping what the interviewer *says* to what you reach for. It is the inverted index of this whole tab, and it is the only lookup direction that matters under pressure.

## Complexity & Derivation

- **Typical time:** This root has no single runtime; each child room contributes its own pattern cost.
- **Typical space:** This root has no single space bound; space is decided by the chosen data structure, recursion stack, and output.
- **Quick derivation:** First classify the input signal, then derive from the selected room: one pass, halving, traversal, frontier, DP table, or proof-driven greedy.

## Core Idea

Interviews do not test whether you can implement a sliding window. They test whether you can *recognise* that this is a sliding window problem in the first ninety seconds. So this map is organised by recognition signal, not by data structure.

## Practice Questions

### Warm-up

- [ ] [Two Sum](https://leetcode.com/problems/two-sum/)
- [ ] [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/)

### Core

- [ ] [Binary Search](https://leetcode.com/problems/binary-search/)
- [ ] [Merge Intervals](https://leetcode.com/problems/merge-intervals/)
- [ ] [Number of Islands](https://leetcode.com/problems/number-of-islands/)
- [ ] [House Robber](https://leetcode.com/problems/house-robber/)

### Hard

- [ ] [Median of Two Sorted Arrays](https://leetcode.com/problems/median-of-two-sorted-arrays/)

## How To Use This Tab

1. Drill **The Signal Table** (Room 6) first and keep coming back to it. Phrase on the left, pattern on the right, under two seconds.
2. Then walk one room at a time, in order. Do not jump to DP because it feels impressive.
3. For each topic: read the hooks, hit **Cover & Recall**, and say the mechanism out loud from memory before revealing.
4. Mark the colour honestly. Yellow means "right but slow" — that is still a gap.
5. Room 7 (**Compose**) is the one most people skip and most on-sites ask: every "design a class with these methods" problem is two primitives bolted together. Learn the seven bolts.
6. Once a week, hit **Drill** for an interleaved set. Recognition only trains under interleaving.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
