---
id: DSA-015
tab: dsa
parent: DSA-009
kind: topic
label: Stacks & Monotonic Stack
subtitle: ""
glyph: 🥞
picture: A stack of plates where you refuse to put a bigger plate on a smaller one — so you pop until you can.
tags: [pattern, underrated]
memory_technique: dual-coding
difficulty: medium
source: algomonster
trap: false
links: []
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 0fe89fd747b1
---
## Memory Hooks

- **"Next greater / next smaller" ⇒ monotonic stack.** No exceptions worth remembering. The stack holds indices still waiting for their answer.
- **What you pop is what you answer** — the moment an element is popped, the current element is its answer. That reframing makes the code write itself.

## Complexity & Derivation

- **Typical time:** O(n).
- **Typical space:** O(n) worst case for the stack.
- **Quick derivation:** Each element is pushed once and popped at most once, so the nested-looking while loop is still linear.

## Core Idea

Keeping the stack sorted means each element is pushed once and popped once, so an apparently O(n²) "look right until you find something bigger" becomes amortised O(n).

## Recognition Signals

- "next greater element"
- "warmer temperature"
- "largest rectangle in histogram"
- valid parentheses

## Pitfalls

- Storing values instead of indices when the answer needs a distance.
- Forgetting to drain the leftover stack after the main loop.

## Practice

- Valid Parentheses
- Daily Temperatures
- Next Greater Element II
- Largest Rectangle in Histogram
- Min Stack

## Practice Questions

### Warm-up — plain stack mechanics

- [ ] [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/)
- [ ] [Min Stack](https://leetcode.com/problems/min-stack/)
- [ ] [Baseball Game](https://leetcode.com/problems/baseball-game/)
- [ ] [Remove All Adjacent Duplicates In String](https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/)
- [ ] [Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/)

### Core — next greater / next smaller

- [ ] [Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/)
- [ ] [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/)
- [ ] [Next Greater Element II](https://leetcode.com/problems/next-greater-element-ii/)
- [ ] [Online Stock Span](https://leetcode.com/problems/online-stock-span/)
- [ ] [Remove K Digits](https://leetcode.com/problems/remove-k-digits/)
- [ ] [Remove Duplicate Letters](https://leetcode.com/problems/remove-duplicate-letters/)
- [ ] [Car Fleet](https://leetcode.com/problems/car-fleet/)
- [ ] [Sum of Subarray Minimums](https://leetcode.com/problems/sum-of-subarray-minimums/)

### Core — stack as parser or simulator

- [ ] [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/)
- [ ] [Decode String](https://leetcode.com/problems/decode-string/)
- [ ] [Simplify Path](https://leetcode.com/problems/simplify-path/)
- [ ] [Asteroid Collision](https://leetcode.com/problems/asteroid-collision/)
- [ ] [Backspace String Compare](https://leetcode.com/problems/backspace-string-compare/)

### Stretch — histogram family and hard variants

- [ ] [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/)
- [ ] [Maximal Rectangle](https://leetcode.com/problems/maximal-rectangle/)
- [ ] [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/)
- [ ] [Longest Valid Parentheses](https://leetcode.com/problems/longest-valid-parentheses/)
- [ ] [Basic Calculator](https://leetcode.com/problems/basic-calculator/)
- [ ] [Maximum Frequency Stack](https://leetcode.com/problems/maximum-frequency-stack/)

### Stretch — the monotonic deque cousin

- [ ] [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
