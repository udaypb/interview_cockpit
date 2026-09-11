---
id: DSA-063
tab: dsa
parent: DSA-033
kind: topic
label: Huffman Coding & Decoding
subtitle: ""
glyph: 🔐
picture: A binary tree where frequent letters sit near the door and rare letters live down long hallways.
tags: [greedy, heap, tree, compression]
memory_technique: dual-coding
difficulty: medium
source: foundations
trap: false
links: [DSA-013, DSA-020, DSA-059]
order: 20
status: unset
review_count: 0
created: 2026-09-07
last_updated: 2026-09-11
link_reasons: [The build loop is repeatedly popping the two smallest nodes from a min-heap., The resulting code table is a binary trie read root-to-leaf., The greedy merge is only correct because of that exchange proof.]
---
## Memory Hooks

- **Two smallest become siblings** — always merge the two lowest frequencies first. The heap is the staging area; the tree is the answer.
- **No code is a prefix of another** — decoding works because every leaf is a complete symbol and every internal node means "keep reading bits."
- **Decode by walking, not by slicing** — start at the root, follow `0/1`, emit only at a leaf, then reset to the root.

## Complexity & Derivation

- **Typical time:** O(k log k) to build the Huffman tree for k distinct symbols; O(m) to decode m bits.
- **Typical space:** O(k) for the heap, tree, and code table; O(h) traversal depth while decoding, where h is tree height.
- **Quick derivation:** Building performs k-1 merges, each with two heap pops and one push at O(log k). Decoding consumes each encoded bit exactly once as one tree edge traversal.

## Core Idea

Huffman coding is a greedy compression algorithm for building an optimal prefix-free binary code from symbol frequencies. Put every symbol in a min-heap by frequency, repeatedly merge the two cheapest nodes, and label left/right edges as bits. Frequent symbols end up closer to the root, so common symbols use shorter codes.

For decoding, the encoded bitstream is not split by fixed width. The tree is the delimiter: walk left/right for each bit, output the symbol when you hit a leaf, then restart at the root for the next symbol.

## Recognition Signals

- "optimal prefix code"
- "variable-length encoding"
- "decode a bit string using a binary tree"
- "merge two smallest weights repeatedly"
- compression, entropy, or weighted path length language

## Pitfalls

- Confusing encoding with decoding: encoding uses a symbol-to-code table; decoding uses the tree.
- Forgetting the prefix-free invariant; if one code can be the prefix of another, streaming decode becomes ambiguous.
- Handling a single-symbol alphabet incorrectly; it still needs a representable code path such as `0`.
- Comparing raw tree shapes when ties exist. Equal frequencies can produce different but equally valid Huffman trees.

## Practice

- Build a Huffman tree from a frequency map by hand, then write the generated codes.
- Decode `010011...` by walking the tree and resetting at each leaf.
- Explain why merging the two least frequent symbols first is safe using an exchange argument.
- Compare Huffman tree construction to the "connect ropes with minimum cost" heap pattern.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_

## Practice Questions

### Core

- [ ] [Minimum Cost to Connect Sticks](https://leetcode.com/problems/minimum-cost-to-connect-sticks/)
- [ ] [Last Stone Weight](https://leetcode.com/problems/last-stone-weight/)
- [ ] [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/)

### Huffman Drills

- [ ] Build a Huffman tree from `{a: 5, b: 9, c: 12, d: 13, e: 16, f: 45}` and write each symbol code.
- [ ] Given a Huffman tree, decode a bitstream by emitting only at leaves.
- [ ] Prove why the two lowest-frequency symbols can be siblings in an optimal tree.
