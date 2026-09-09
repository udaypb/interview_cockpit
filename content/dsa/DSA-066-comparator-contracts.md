---
id: DSA-066
tab: dsa
parent: DSA-012
kind: topic
label: Comparator Contracts
subtitle: ""
glyph: ⚖️
picture: A judge comparing cards with one consistent rule, never changing the verdict mid-trial.
tags: [sorting, comparator, trap]
memory_technique: dual-coding
difficulty: medium
source: foundations
trap: true
archived: false
links: []
order: 20
collapsed: false
review_count: 0
created: 2026-09-09
last_updated: 2026-09-09
---
## Memory Hooks

- **A comparator must be a law, not an opinion** — if A comes before B and B before C, then A must come before C. Break transitivity and the sort can behave like the ground moved.
- **Return order, not cleverness** — sort by primary key, then secondary key, then tie-breaker. A boring comparator is a correct comparator.
- **Never subtract blindly** — `a - b` can overflow in fixed-width languages. Use explicit comparisons when values may be large.

## Complexity & Derivation

- **Typical time:** O(n log n) comparisons for comparison sort.
- **Typical space:** Depends on the language sort; stable implementations often use O(n) auxiliary space.
- **Quick derivation:** The comparator runs O(n log n) times, so an expensive comparator changes the practical cost even when the asymptotic sort bound is unchanged.

## Core Idea

Custom sorting is about defining a strict, consistent ordering. The algorithm can only be trusted if the comparison rule is transitive, deterministic, and handles ties deliberately.

## Recognition Signals

- "sort by X, then by Y"
- "largest concatenated number"
- "custom alphabet order"
- "reconstruct by height/rank"

## Pitfalls

- Writing a non-transitive comparator such as "prefer whichever pair looks bigger locally" without checking cycles.
- Forgetting tie-breakers, which makes output unstable or nondeterministic across runs.
- Assuming every language sort is stable.

## Practice

- State the comparator contract before coding.
- Test the comparator on three items, not just two.
- Explain whether your chosen language's default sort is stable.

## Practice Questions

### Core

- [ ] [Custom Sort String](https://leetcode.com/problems/custom-sort-string/)
- [ ] [Sort the People](https://leetcode.com/problems/sort-the-people/)

### Medium

- [ ] [Largest Number](https://leetcode.com/problems/largest-number/)
- [ ] [Queue Reconstruction by Height](https://leetcode.com/problems/queue-reconstruction-by-height/)

### Hard

- [ ] [Russian Doll Envelopes](https://leetcode.com/problems/russian-doll-envelopes/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
