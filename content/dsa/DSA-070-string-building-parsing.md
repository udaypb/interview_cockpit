---
id: DSA-070
tab: dsa
parent: DSA-004
kind: topic
label: String Building & Parsing
subtitle: ""
glyph: 🧶
picture: Knitting one long scarf instead of re-knitting the whole thing after every stitch.
tags: [fundamental, trap]
memory_technique: dual-coding
difficulty: easy
source: foundations
trap: true
links: [DSA-004, DSA-038, DSA-015]
order: 40
status: unset
review_count: 0
created: 2026-09-09
last_updated: 2026-09-11
seed_hash: a4d8e7db00f8
link_reasons: [Character counting for anagrams and windows starts here., Quadratic concatenation is one of the recurring complexity traps., "Nested parsing — brackets, decode string, calculators — is stack work."]
---
## Memory Hooks

- **Concatenating in a loop is O(n²).** Strings are immutable in Java/Python/C#, so `s += c` copies everything each time. Use a builder or a list and join once.
- **Parsing is a state machine — say the states out loud.** In a number? In a sign? Just saw a dot? That framing turns the messy string problems into mechanical ones.

## Complexity & Derivation

- **Typical time:** O(n) with a builder; O(n^2) if you concatenate in a loop.
- **Typical space:** O(n) for the output buffer.
- **Quick derivation:** Immutable strings copy the whole buffer per concatenation, giving 1+2+...+n work; a builder appends in amortised O(1).

## Core Idea

String immutability makes naive building quadratic, and most "hard" string problems are really small state machines over characters plus careful boundary handling.

## Recognition Signals

- building output character by character
- "valid number"/"atoi"/"basic calculator"
- "reverse words"

## Pitfalls

- Quadratic concatenation in a hot loop.
- Unicode: length in code units is not length in characters.

## Practice

- String to Integer (atoi) (LC 8)
- Reverse Words in a String (LC 151)
- Basic Calculator (LC 224)
- Valid Number (LC 65)

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
