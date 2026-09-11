---
id: SD-020
tab: system-design
parent: SD-016
kind: topic
label: Blob & Object Storage
subtitle: ""
glyph: 📦
picture: "A loading bay: crates never come through the front office, they go straight to the warehouse."
tags: [pattern]
memory_technique: dual-coding
difficulty: medium
source: hellointerview
trap: false
links: [SD-034, SD-007]
order: 40
status: unset
review_count: 0
created: 2026-09-06
last_updated: 2026-09-11
seed_hash: 2cd44d7f1325
link_reasons: [CDN delivery of blobs is read scaling by another name., Presigned URLs are an API design decision about who touches the bytes.]
---
## Memory Hooks

- **Presigned URL: the file never touches your servers.** Client uploads straight to S3; your API only issues permission. This is the expected answer for any upload question.
- **Metadata in the database, bytes in object storage.** Never store the blob in the relational store.

## Core Idea

Object stores are cheap, effectively unbounded, and serve well through a CDN, but they are not a filesystem: no partial appends, eventual listing consistency in some services, and per-object request costs.

## Recognition Signals

- "upload a photo/video/document"
- "how do you serve large files"

## Pitfalls

- Proxying uploads through the application tier and turning your API into a bandwidth bottleneck.

## Practice

- Design a resumable multi-GB upload with presigned multipart URLs.

## My Notes

_(empty — write your own explanation here; the generation effect is real)_
