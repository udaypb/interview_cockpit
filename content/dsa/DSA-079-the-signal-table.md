---
id: DSA-079
tab: dsa
parent: DSA-034
kind: topic
label: The Signal Table
subtitle: ""
glyph: 🗺️
picture: "One laminated card: left column what they say, right column what you reach for."
tags: [meta, must-know, high-frequency]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: [DSA-038, DSA-035, DSA-036]
order: 50
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: cc571c6b1eda
link_reasons: [Recognising the pattern is worthless if you then hit a known trap implementing it., "This is the lookup you run during the opening, right after restating the problem.", Naming the pattern gives you its complexity to state out loud immediately.]
---
## Memory Hooks

- **This is the inverted index of the whole tab.** Every other box asks "what are this pattern's signals?"; this one asks the interview question — "I heard X, what do I reach for?"
- **Drill it in the direction you will be asked.** Cover the right column, read a phrase, name the pattern in under two seconds. That is the only retrieval direction that matters in the room.

## Complexity & Derivation

- **Typical time:** Not applicable — this is a lookup card, not an algorithm.
- **Typical space:** One index card.
- **Quick derivation:** The value is retrieval latency: the target is naming the pattern in under two seconds.

## Core Idea

| If the question says… | Reach for | Because |
|---|---|---|
| "sorted" / "rotated" / "in O(log n)" | Binary Search | order lets you discard half |
| "top K" / "K closest" / "K most frequent" | Heap (size K) | only the K-boundary matters |
| "substring" / "subarray" (contiguous) | Sliding Window | window summary updates in O(1) |
| "subsequence" (skipping allowed) | DP | pick-or-skip with overlap |
| "how many ways" / "count paths" | DP | overlapping subproblems |
| "minimum steps" / equal edge cost | BFS | ring order = shortest first |
| "cheapest" / weighted edges | Dijkstra | heap-ordered frontier |
| "prerequisite" / "build order" | Topological Sort | DAG ordering, cycle = impossible |
| "connected" / "same group" as edges arrive | Union-Find | online connectivity |
| "next greater" / "next warmer" | Monotonic Stack | answer pops out amortised O(1) |
| "parentheses" / "undo" / "nesting" | Stack | LIFO by definition |
| "prefix" / "autocomplete" / "dictionary" | Trie | cost is word length, not corpus size |
| "all combinations / permutations / subsets" | Backtracking | choose · explore · un-choose |
| "sum of range" / many range queries | Prefix Sums | range = difference of two prefixes |
| "range query WITH updates" | Segment Tree / BIT | log n per query and per update |
| "two sum" / "seen before" / "frequency" | Hash Map | memory of the past in O(1) |
| "values are 1..n" + "no extra space" | Cyclic Sort | the array IS the hash table |
| "median of a stream" | Two Heaps | split at the median |
| "merge K sorted…" | K-Way Merge heap | one candidate per list |
| "design a class with these methods" | Data Structure Design | bolt primitives to hit each method's target |
| "intervals" / "meetings" / "rooms" | Sort by start, then sweep | one pass after sorting |
| "maximum subarray" | Kadane (greedy) | extend or restart at each index |
| "palindrome" | Two Pointers / DP | verify from ends, or count cuts |
| "single number" / "appears once" | XOR | pairs cancel |
| "at most / exactly K distinct" | Variable window + counts | validity check in O(1) |

## Recognition Signals

- The first ninety seconds of any coding interview
- When you have read the problem twice and still have no pattern

## Pitfalls

- Memorising the table without having solved problems behind each row — the phrase triggers the name but not the implementation.
- Forcing a match. If nothing fits, say so and reason from the input shape instead of guessing a pattern.

## Practice

- Cover the right column and drill all 25 rows in under a minute.
- For each row you cannot immediately implement, open that pattern box and mark it honestly.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
