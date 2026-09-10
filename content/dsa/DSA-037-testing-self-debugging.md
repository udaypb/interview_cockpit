---
id: DSA-037
tab: dsa
parent: DSA-034
kind: topic
label: Testing & Self-Debugging
subtitle: ""
glyph: 🧪
picture: "Walking your own code with a pencil, playing the role of the machine."
tags: [meta]
memory_technique: dual-coding
difficulty: easy
source: execution
trap: false
links: []
order: 30
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-10
seed_hash: 914d5b8aaa22
---
## Memory Hooks

- **Three tests, always** — the happy path, the empty/single input, and the adversarial one (duplicates, negatives, all-same, overflow).
- **Find your own bug** — spotting and fixing your own error scores higher than never having one pointed out.

## Complexity & Derivation

- **Typical time:** Test execution cost follows the candidate algorithm plus the number of test cases.
- **Typical space:** Test scaffolding is usually O(1) extra, unless large generated fixtures are built.
- **Quick derivation:** Use tests to hit the boundaries that most often change complexity behavior: empty, one item, all same, sorted, skewed, and dense.

## Core Idea

Dry-running is where correctness is actually established in an interview, since you usually cannot execute. It is also the cheapest place to catch off-by-one errors.

## Recognition Signals

- After the code is written, before you say "done"

## Pitfalls

- Declaring completion and letting the interviewer find the null-input crash.

## Practice

- On every problem, list edge cases *before* coding and check them off after.

## Practice Questions

### Warm-up

- [ ] [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/)

### Core

- [ ] [Binary Search](https://leetcode.com/problems/binary-search/)
- [ ] [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/)

### Medium

- [ ] [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/)

### Drill

- [ ] Before submitting, run happy path, empty/single, and adversarial duplicate/negative tests.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
