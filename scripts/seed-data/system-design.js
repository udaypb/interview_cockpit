'use strict';
/**
 * System Design map.
 * Rooms 1-2 are the fundamentals most candidates skip and then get caught on in
 * deep dives. Rooms 3-5 follow the Hello Interview "in a hurry" spine (core
 * concepts, key technologies, patterns). Room 6 is the delivery framework - the
 * thing you actually execute in the 45 minutes.
 */
module.exports = {
  tab: 'system-design',
  prefix: 'SD',
  root: {
    label: 'System Design',
    subtitle: 'Fundamentals underneath, framework on top.',
    glyph: '🏗️',
    picture: 'A building cutaway: foundations (CS), frame (distributed systems), rooms (storage), fittings (technologies), and a floor plan you present.',
    acronym: 'FDS-TPD — Fundamentals, Distributed, Storage, Tech, Patterns, Delivery',
    body: [
      '## Memory Hooks',
      '',
      '- **The cutaway building** — you are always describing a building from the ground up: **F**oundations (CS fundamentals), the **D**istributed frame, the **S**torage rooms, the **T**echnology fittings, the **P**atterns that solve recurring rooms, and the **D**elivery walkthrough you give the client.',
      '- **Every design decision is a trade** — if you name a choice without naming what it costs, you have not designed anything. "I will use X, which costs me Y, which is acceptable here because Z."',
      '',
      '## Core Idea',
      '',
      'Senior system design interviews are not won by knowing more technologies. They are won by (a) driving the conversation with a framework, (b) doing capacity maths out loud, and (c) going genuinely deep on two or three components rather than shallow on ten.',
      '',
      '## How To Use This Tab',
      '',
      '1. Rooms 1 and 2 are the ones that decide senior vs staff. Do not skip them because they feel like theory — they are exactly where deep dives go.',
      '2. For every technology in Room 4, be able to say: what it is, the one thing it is uniquely good at, and when you would *not* use it.',
      '3. Room 6 is muscle memory. Rehearse the framework until the structure is automatic and your attention is free for the actual problem.',
      ''
    ].join('\n')
  },

  branches: [
    /* ------------------------------------------------------------ ROOM 1 */
    {
      id: 'cs-fundamentals',
      label: 'Room 1 · CS Fundamentals',
      glyph: '🧱',
      picture: 'The foundations below ground: nobody sees them until the building cracks.',
      acronym: 'Process, packet, protocol',
      story: 'A request leaves a browser (DNS), crosses the wire (TCP/TLS), speaks a language (HTTP/gRPC), lands in a process, is handed to a thread, touches memory, and eventually hits a disk.',
      technique: 'method-of-loci',
      topics: [
        {
          label: 'Processes, Threads & Concurrency',
          glyph: '🧵',
          picture: 'One kitchen (process), several cooks (threads) sharing one set of knives — and fighting over them.',
          difficulty: 'medium', source: 'cs-fundamentals', tags: ['fundamental', 'must-know'],
          hooks: [
            '**Process = isolated address space; thread = shared address space.** Every concurrency bug you have ever had comes from that word *shared*.',
            '**Concurrency is dealing with many things at once; parallelism is doing many things at once.** An async single-threaded server is concurrent and not parallel — that distinction gets asked directly.'
          ],
          core: 'Threads share heap memory, so coordination (locks, atomics, immutability) is required for correctness, and coordination is what limits throughput. Contention, context switches and false sharing are the practical costs.',
          signals: ['"how would you handle 10k concurrent requests"', 'thread pool sizing', 'anything about race conditions'],
          pitfalls: [
            'Sizing a thread pool by CPU count when the workload is IO-bound — you want far more threads, or async IO.',
            'Assuming a lock is cheap; an uncontended lock is cheap, a contended one is a scheduler round trip.'
          ],
          practice: ['Explain out loud why a blocking JDBC call inside an async handler destroys throughput.']
        },
        {
          label: 'Networking: DNS → TCP → TLS → HTTP',
          glyph: '🌐',
          picture: 'A parcel: address lookup, handshake at the door, sealed envelope, then the letter inside.',
          difficulty: 'medium', source: 'hellointerview', tags: ['fundamental', 'must-know'],
          hooks: [
            '**Walk the packet** — DNS resolves the name, TCP does a 3-way handshake, TLS adds 1-2 more round trips, then HTTP carries the payload. Each layer costs round trips, and round trips are why latency is geography.',
            '**TCP vs UDP = guaranteed vs fast.** Ordering and retransmission cost you head-of-line blocking; video and gaming happily drop packets instead.'
          ],
          core: 'Almost all latency in a distributed system is round trips multiplied by distance. Connection reuse (keep-alive), TLS session resumption and CDNs all exist to remove round trips.',
          signals: ['"why is this slow for users in Europe"', 'protocol choice questions', 'connection pooling'],
          pitfalls: ['Ignoring TLS handshake cost when proposing a new service hop per request.'],
          practice: ['Draw the full round-trip timeline for a cold HTTPS request and label every RTT.']
        },
        {
          label: 'HTTP, WebSockets, SSE & gRPC',
          glyph: '📡',
          picture: 'Four phone styles: knock-and-ask, open line both ways, a loudspeaker one way, and a fast private cable.',
          difficulty: 'medium', source: 'hellointerview', tags: ['fundamental', 'high-frequency'],
          hooks: [
            '**Direction and duration pick the protocol** — client-pull short = HTTP; server-push one-way = SSE; bidirectional long-lived = WebSocket; internal service-to-service = gRPC.',
            '**SSE is the underrated answer** — for notifications and live feeds it gives you server push over plain HTTP with automatic reconnect, and no sticky-session pain.'
          ],
          core: 'Real-time delivery is a choice about who initiates and how long the connection lives. Long-lived connections move the hard problem to connection state: which server holds this user, and what happens when it dies.',
          signals: ['"live updates"/"chat"/"notifications"/"collaborative editing"'],
          pitfalls: ['Choosing WebSockets for one-way updates and inheriting sticky sessions and connection-affinity load balancing for no benefit.'],
          practice: ['For chat, live scores and a progress bar, justify a different protocol for each.']
        },
        {
          label: 'Load Balancing',
          glyph: '⚖️',
          picture: 'A maître d\' seating diners: round the tables, or to whoever has the fewest guests.',
          difficulty: 'medium', source: 'hellointerview', tags: ['fundamental'],
          hooks: [
            '**L4 moves packets, L7 reads requests.** L7 can route on path or header and terminate TLS; L4 is faster and dumber.',
            '**Least-connections beats round-robin when request cost varies** — and in real systems it always varies.'
          ],
          core: 'A load balancer is also your health-check and failure-isolation point. Health checks that only test "process alive" rather than "dependency reachable" are a classic incident cause.',
          signals: ['Every design, at the entry point', '"how do you handle a hot server"'],
          pitfalls: ['Health checks that pass while the service cannot reach its database, so traffic keeps flowing to a broken node.'],
          practice: ['Explain how you drain a node for deploy without dropping in-flight requests.']
        },
        {
          label: 'API Design, Idempotency & Rate Limiting',
          glyph: '🔌',
          picture: 'A ticket window with a numbered stub: hand the same stub twice, you still get one ticket.',
          difficulty: 'medium', source: 'hellointerview', tags: ['fundamental', 'must-know'],
          hooks: [
            '**Idempotency key = the same request twice must not charge twice.** Any payment, order or "create" endpoint in a distributed system needs one, because retries are guaranteed.',
            '**Token bucket for bursts, leaky bucket for smoothing.** Say which one and why — bursts are usually what you actually want to allow.'
          ],
          core: 'Networks retry. Therefore any non-idempotent write is eventually executed more than once. Idempotency keys, deduplication windows and conditional writes are how you keep at-least-once delivery from becoming double-charging.',
          signals: ['payments/orders', '"what if the client retries"', '"how do you protect the API"'],
          pitfalls: ['Treating idempotency as a client concern — the server must store and honour the key.'],
          practice: ['Design a POST /payments endpoint that is safe under arbitrary client retries.']
        }
      ]
    },

    /* ------------------------------------------------------------ ROOM 2 */
    {
      id: 'distributed',
      label: 'Room 2 · Distributed Systems',
      glyph: '🕸️',
      picture: 'A frame of steel beams: the building only stands because of how the joints handle movement.',
      acronym: 'CAP · Consistency · Consensus · Clocks',
      story: 'Partitions happen, so you pick C or A; that choice names your consistency model; keeping replicas agreed needs consensus; and none of it works if you trust clocks.',
      technique: 'elaborative-interrogation',
      topics: [
        {
          label: 'CAP & PACELC',
          glyph: '🔺',
          picture: 'A three-way tug of war where the rope always snaps in the same place.',
          difficulty: 'medium', source: 'hellointerview', tags: ['fundamental', 'must-know', 'high-frequency'],
          hooks: [
            '**Partitions are not optional** — P is a fact of networks, so CAP is really "when the network splits, do you refuse writes (CP) or serve possibly-stale data (AP)?"',
            '**PACELC is the grown-up version** — *else*, when there is no partition, you still trade Latency against Consistency. That is the trade you make every single day, partition or not.'
          ],
          core: 'CAP is about behaviour during a partition only. The more useful everyday framing is PACELC, because the latency-vs-consistency trade is continuous, not a crisis-only decision.',
          signals: ['"can this be eventually consistent?"', 'multi-region designs', 'choosing a database'],
          pitfalls: ['Saying "we pick AP" without naming what the user sees when data is stale — that is the actual design decision.'],
          practice: ['For a like-count, a bank balance and a seat booking, pick C or A and defend each.']
        },
        {
          label: 'Consistency Models',
          glyph: '📐',
          picture: 'A spectrum dial from "everyone sees it instantly" to "everyone sees it eventually".',
          difficulty: 'hard', source: 'distributed-systems', tags: ['fundamental', 'senior-signal'],
          hooks: [
            '**The useful ladder** — strong (linearizable) → sequential → causal → read-your-writes → eventual. Name the *weakest* model that still satisfies the product requirement; that is the senior move.',
            '**Read-your-writes is the one users notice** — a user who posts a comment and does not see it assumes the system is broken, even if everyone else is fine.'
          ],
          core: 'Consistency models are contracts about what orderings of reads and writes are observable. Weaker models buy latency and availability; the engineering skill is knowing which weakening the product can actually tolerate.',
          signals: ['"is stale data acceptable"', 'replica reads', 'multi-region writes'],
          pitfalls: ['Using "eventual consistency" as a catch-all without specifying the convergence window or conflict resolution.'],
          practice: ['Explain read-your-writes with a concrete session-affinity or write-timestamp implementation.']
        },
        {
          label: 'Replication & Partitioning',
          glyph: '🧬',
          picture: 'Copies of a ledger in several branches, plus a rule for which branch owns which pages.',
          difficulty: 'hard', source: 'distributed-systems', tags: ['fundamental', 'must-know'],
          hooks: [
            '**Replication is for availability and read scale; partitioning (sharding) is for write scale and data size.** Confusing the two is a common interview stumble.',
            '**The shard key is the whole design** — pick it wrong and you get hot shards and cross-shard transactions, and no amount of hardware saves you.'
          ],
          core: 'Leader-follower replication gives read scale with replication lag; multi-leader and leaderless buy write availability at the price of conflict resolution. Partitioning splits the keyspace; range partitioning gives efficient scans but risks hotspots, hashing spreads load but destroys scan locality.',
          signals: ['"how do you scale this to 10x writes"', '"what is your shard key"', 'celebrity/hot-key problems'],
          pitfalls: ['Sharding by something monotonic like timestamp — all writes land on one shard.'],
          practice: ['Choose and defend a shard key for a chat app, then explain what breaks for a group with 1M members.']
        },
        {
          label: 'Consistent Hashing',
          glyph: '⭕',
          picture: 'A clock face with servers pinned at hours; adding one only steals the minutes just before it.',
          difficulty: 'medium', source: 'hellointerview', tags: ['fundamental'],
          hooks: [
            '**Plain `hash % N` remaps almost everything when N changes.** Consistent hashing remaps only ~1/N of keys. That is the entire reason it exists.',
            '**Virtual nodes fix lumpiness** — each physical server occupies many points on the ring, or load distributes unevenly.'
          ],
          core: 'Mapping both keys and servers onto one ring means a server joining or leaving only affects its immediate arc, which is what makes elastic scaling of caches and partitioned stores practical.',
          signals: ['cache clusters', 'DynamoDB/Cassandra internals', '"what happens when you add a node"'],
          pitfalls: ['Forgetting virtual nodes and getting a badly skewed distribution with few servers.'],
          practice: ['Explain what happens to in-flight cache hits when a node dies mid-request.']
        },
        {
          label: 'Consensus & Coordination',
          glyph: '🗳️',
          picture: 'A committee that refuses to act until a majority signs the same page.',
          difficulty: 'hard', source: 'distributed-systems', tags: ['senior-signal'],
          hooks: [
            '**Quorum: W + R > N gives you read-your-writes.** That inequality is worth memorising verbatim.',
            '**Raft = leader election + replicated log.** You do not implement it; you *use* it (etcd, ZooKeeper) and you must know why you need it: exactly-one leader, agreed order.'
          ],
          core: 'Consensus lets a set of unreliable nodes agree on one value or one ordering despite failures. It costs round trips and requires a majority, so you use it for control-plane decisions (leadership, configuration, locks), not for every data write.',
          signals: ['leader election', 'distributed locks', '"how do you guarantee only one worker processes this"'],
          pitfalls: ['Building a distributed lock on a single Redis node and calling it safe — fencing tokens exist for a reason.'],
          practice: ['Explain why a lock with a TTL still needs a fencing token.']
        },
        {
          label: 'Failure, Retries & Backpressure',
          glyph: '🛑',
          picture: 'A dam with a spillway: when the flood comes you release pressure rather than burst.',
          difficulty: 'hard', source: 'distributed-systems', tags: ['senior-signal', 'must-know'],
          hooks: [
            '**Retries without jitter cause the outage** — synchronised retry storms are self-inflicted DDoS. Exponential backoff *with jitter*, always.',
            '**Circuit breaker = stop calling the thing that is already down.** Failing fast preserves your own threads for traffic you can still serve.'
          ],
          core: 'In distributed systems the interesting failures are partial and correlated. Timeouts, bounded retries with jitter, circuit breakers, bulkheads and load shedding are the standard kit; the goal is graceful degradation rather than cascading collapse.',
          signals: ['"what happens when the downstream is slow"', 'anything about resilience or SLOs'],
          pitfalls: ['Retrying non-idempotent operations.', 'Timeouts longer than the caller\'s timeout, so work continues after nobody is listening.'],
          practice: ['Trace how one slow dependency exhausts a thread pool and takes down an unrelated endpoint.']
        },
        {
          label: 'Time, Ordering & Clocks',
          glyph: '⏰',
          picture: 'Two wall clocks in different rooms that disagree, and a numbered logbook that does not.',
          difficulty: 'hard', source: 'distributed-systems', tags: ['senior-signal', 'underrated'],
          hooks: [
            '**Never order events by wall clock across machines** — clock skew is real and NTP jumps backwards. Use logical clocks (Lamport) or vector clocks for causality.',
            '**Last-write-wins silently loses data** — it is a conflict-resolution policy, not a correctness guarantee.'
          ],
          core: 'Without a global clock, "happened before" is only knowable through causality tracking. Logical and vector clocks encode that ordering; hybrid clocks (as in CockroachDB/Spanner) combine physical time with logical counters.',
          signals: ['conflict resolution', 'event ordering', 'multi-master writes'],
          pitfalls: ['Assuming timestamps from different servers are comparable.'],
          practice: ['Describe a data-loss scenario caused purely by last-write-wins with skewed clocks.']
        }
      ]
    },

    /* ------------------------------------------------------------ ROOM 3 */
    {
      id: 'storage',
      label: 'Room 3 · Data & Storage',
      glyph: '🗄️',
      picture: 'A warehouse: shelves (tables), a card catalogue (indexes), a hot desk near the door (cache), and a loading bay for crates (blobs).',
      acronym: 'Model · Index · Cache · Blob',
      story: 'You model the data, index the access paths, cache the hot reads, and push the big crates out to object storage where they belong.',
      technique: 'chunking',
      topics: [
        {
          label: 'SQL vs NoSQL & Data Modelling',
          glyph: '🧾',
          picture: 'A filing cabinet with strict forms, next to a box of loose folders you can shape however you like.',
          difficulty: 'medium', source: 'hellointerview', tags: ['fundamental', 'must-know', 'high-frequency'],
          hooks: [
            '**Model the access patterns, not the entities** — in NoSQL especially, you design the table around the queries you must serve. Write the queries first.',
            '**"NoSQL scales better" is the wrong answer** — modern Postgres shards and replicates fine. The real reasons are data shape, access pattern and operational model.'
          ],
          core: 'Relational stores give you joins, transactions and flexible querying at the cost of a rigid schema and harder horizontal scaling. Document/wide-column stores give you predictable single-partition performance if and only if your access pattern matches the key design.',
          signals: ['Every design, early — "what does the data look like?"'],
          pitfalls: ['Denormalising before you have an access pattern that requires it, then fighting update anomalies forever.'],
          practice: ['Model a feed in Postgres and in DynamoDB; name what the second one gives up.']
        },
        {
          label: 'Indexing & Query Performance',
          glyph: '📇',
          picture: 'A card catalogue: without it, a librarian reads every book to find one word.',
          difficulty: 'medium', source: 'hellointerview', tags: ['fundamental', 'must-know'],
          hooks: [
            '**B-tree for ranges, hash for equality, inverted for text, geohash/R-tree for space.** Match the index to the query shape.',
            '**An index is a write tax** — every index slows inserts and consumes storage. "Add an index" is a trade, and you should say so.'
          ],
          core: 'Indexes turn full scans into logarithmic lookups by maintaining a sorted or hashed auxiliary structure. Composite index column order matters: it serves prefixes of the key, left to right, and nothing else.',
          signals: ['"this query is slow"', '"how do you support search on X"', 'deep dive on a database'],
          pitfalls: ['Assuming an index on (a,b) helps a query filtering only on b — it does not.'],
          practice: ['Explain a covering index and when it removes a table lookup entirely.']
        },
        {
          label: 'Caching Strategies',
          glyph: '⚡',
          picture: 'A hot desk by the door holding the twenty files everyone keeps asking for.',
          difficulty: 'medium', source: 'hellointerview', tags: ['fundamental', 'must-know', 'high-frequency'],
          hooks: [
            '**Cache-aside is the default** — read cache, miss, read DB, write cache. Write-through and write-behind exist but you must justify them.',
            '**Invalidation is the hard half** — TTL is the blunt tool, explicit invalidation is precise and fragile. "There are only two hard problems" is a joke because it is true.'
          ],
          core: 'Caching converts repeated expensive reads into cheap ones by accepting bounded staleness. The failure modes to name are stampede (many misses at once — mitigate with request coalescing or jittered TTLs), hot keys, and cold-start after deploy.',
          signals: ['read-heavy workloads', '"how do you get p99 down"', 'CDN questions'],
          pitfalls: ['Caching per-user data in a shared CDN layer.', 'Uniform TTLs causing synchronised mass expiry.'],
          practice: ['Design cache invalidation for a profile page updated by both the user and an admin tool.']
        },
        {
          label: 'Blob & Object Storage',
          glyph: '📦',
          picture: 'A loading bay: crates never come through the front office, they go straight to the warehouse.',
          difficulty: 'medium', source: 'hellointerview', tags: ['pattern'],
          hooks: [
            '**Presigned URL: the file never touches your servers.** Client uploads straight to S3; your API only issues permission. This is the expected answer for any upload question.',
            '**Metadata in the database, bytes in object storage.** Never store the blob in the relational store.'
          ],
          core: 'Object stores are cheap, effectively unbounded, and serve well through a CDN, but they are not a filesystem: no partial appends, eventual listing consistency in some services, and per-object request costs.',
          signals: ['"upload a photo/video/document"', '"how do you serve large files"'],
          pitfalls: ['Proxying uploads through the application tier and turning your API into a bandwidth bottleneck.'],
          practice: ['Design a resumable multi-GB upload with presigned multipart URLs.']
        },
        {
          label: 'Search & Text Indexing',
          glyph: '🔎',
          picture: 'A book index at the back: word → the pages it appears on.',
          difficulty: 'medium', source: 'hellointerview', tags: ['pattern'],
          hooks: ['**Inverted index = term → document list.** That one line explains Elasticsearch, Lucene and every full-text engine.'],
          core: 'Search engines pre-tokenise and invert documents so a query is a set intersection rather than a scan, then rank by relevance. They are typically near-real-time and eventually consistent with the source of truth, which must be stated.',
          signals: ['"search by keyword"', '"autocomplete"', '"filter and rank results"'],
          pitfalls: ['Treating Elasticsearch as a primary datastore rather than a derived index you can rebuild.'],
          practice: ['Explain how you keep a search index in sync with Postgres, and what the lag window means for users.']
        }
      ]
    },

    /* ------------------------------------------------------------ ROOM 4 */
    {
      id: 'technologies',
      label: 'Room 4 · Key Technologies',
      glyph: '🧰',
      picture: 'A toolbox where every tool has one job it is unbeatable at, and several it is terrible at.',
      acronym: 'One superpower, one disqualifier',
      story: 'For each tool you carry two sentences: the superpower that makes you reach for it, and the situation where reaching for it is a mistake.',
      technique: 'dual-coding',
      topics: [
        {
          label: 'Redis',
          glyph: '🔴',
          picture: 'A whiteboard by the door: instant to read and write, wiped if the building loses power.',
          difficulty: 'medium', source: 'hellointerview', tags: ['technology', 'high-frequency'],
          hooks: ['**Superpower**: sub-millisecond in-memory data structures — not just strings but sorted sets, which give you leaderboards, rate limiters and priority queues for free.', '**Disqualifier**: it is memory-bound and its persistence is best-effort; do not make it your source of truth for anything you cannot rebuild.'],
          core: 'Single-threaded command execution means atomic operations without locks. Sorted sets (ZSET) are the interview workhorse: ranked feeds, sliding-window rate limits, and time-ordered queues.',
          signals: ['cache', 'rate limiting', 'leaderboard', 'session store', 'distributed lock (with care)'],
          pitfalls: ['Assuming Redis persistence is durable like a database.', 'Big-key operations blocking the single thread.'],
          practice: ['Implement a sliding-window rate limiter with a ZSET and explain its memory cost.']
        },
        {
          label: 'Kafka & Event Streaming',
          glyph: '🌊',
          picture: 'A conveyor of numbered crates that everyone can read at their own pace, and nobody removes.',
          difficulty: 'hard', source: 'hellointerview', tags: ['technology', 'high-frequency', 'must-know'],
          hooks: [
            '**A partitioned, ordered, replayable log — not a queue.** Consumers hold offsets; the log keeps the data. Replay is the feature that changes architectures.',
            '**Ordering is per partition only.** If you need per-user ordering, the user id is your partition key. This is the single most-asked Kafka detail.'
          ],
          core: 'Kafka decouples producers from consumers in time as well as space, absorbs bursts, and lets you add new consumers that reprocess history. The costs are at-least-once delivery (so consumers must be idempotent) and partition-count decisions that are painful to change later.',
          signals: ['"decouple these services"', '"handle traffic spikes"', 'CDC/event sourcing', 'fan-out to many consumers'],
          pitfalls: ['Assuming global ordering across partitions.', 'Too few partitions capping consumer parallelism forever.'],
          practice: ['Design an order pipeline where each user\'s events stay ordered but total throughput still scales.']
        },
        {
          label: 'Cassandra & DynamoDB',
          glyph: '🗃️',
          picture: 'A warehouse with numbered aisles: instant if you know the aisle, hopeless if you must search every one.',
          difficulty: 'hard', source: 'hellointerview', tags: ['technology'],
          hooks: [
            '**Partition key decides everything.** Query by it and you get predictable single-digit-millisecond reads; query without it and you are scanning.',
            '**Wide-column = one row per partition, sorted by clustering key** — perfect for time series and per-user feeds.'
          ],
          core: 'These are horizontally scalable, high-availability stores built on consistent hashing and tunable quorum. They trade ad-hoc querying and joins for predictable performance at scale.',
          signals: ['massive write throughput', 'time-series/event data', 'per-entity feed reads', 'multi-region availability'],
          pitfalls: ['Designing a hot partition (e.g. all writes keyed on today\'s date).', 'Expecting secondary indexes to behave like SQL ones.'],
          practice: ['Design a DynamoDB table for a user activity feed; state PK, SK and the exact queries served.']
        },
        {
          label: 'PostgreSQL',
          glyph: '🐘',
          picture: 'The reliable filing cabinet that turns out to also do JSON, search and geo.',
          difficulty: 'medium', source: 'hellointerview', tags: ['technology', 'high-frequency'],
          hooks: ['**Superpower**: ACID transactions plus genuinely broad capability — JSONB, full-text, PostGIS, and now vectors via pgvector. Boring and correct.', '**Disqualifier**: single-writer by default; scaling writes means sharding, which you have to build or buy.'],
          core: 'MVCC gives readers non-blocking snapshots. Know the isolation levels — read committed is the default and does not prevent write skew; serializable does, at a throughput cost.',
          signals: ['transactional integrity', 'complex queries and joins', '"just use Postgres" is often the right senior answer'],
          pitfalls: ['Ignoring connection limits — every connection is a backend process; use a pooler.'],
          practice: ['Explain a write-skew bug that read-committed allows and serializable prevents.']
        },
        {
          label: 'Stream Processing (Flink) & CDC',
          glyph: '🔁',
          picture: 'A machine on the conveyor that reshapes crates as they pass, and never stops the belt.',
          difficulty: 'hard', source: 'hellointerview', tags: ['technology', 'senior-signal'],
          hooks: ['**Windowing + watermarks** — you must define what "late data" means, because in a stream there is no such thing as "all the data has arrived".', '**CDC turns your database\'s write-ahead log into an event stream** — the clean way to keep caches and search indexes in sync without dual writes.'],
          core: 'Stream processors maintain continuous stateful computations over unbounded data with checkpointing for exactly-once effects. CDC removes the dual-write problem by deriving events from the commit log itself.',
          signals: ['real-time aggregation/analytics', '"keep search index in sync"', 'fraud detection'],
          pitfalls: ['Dual writes to database and queue in application code — they will diverge on partial failure.'],
          practice: ['Explain why dual writes break and how CDC fixes it.']
        },
        {
          label: 'API Gateway & Service Mesh',
          glyph: '🚪',
          picture: 'The building\'s reception: checks ID, logs the visit, and turns people away politely.',
          difficulty: 'medium', source: 'hellointerview', tags: ['technology'],
          hooks: ['**Gateway = north-south (client to system); mesh = east-west (service to service).** Auth, rate limiting and routing sit at the gateway so services do not each reimplement them.'],
          core: 'Centralising cross-cutting concerns at the edge keeps services focused, at the cost of a component that must itself be highly available and can become an operational bottleneck.',
          signals: ['Any microservice design, at the boundary', 'auth and rate-limiting questions'],
          pitfalls: ['Putting business logic in the gateway and creating a distributed monolith.'],
          practice: ['List exactly which concerns belong at the gateway versus in the service.']
        },
        {
          label: 'ZooKeeper / etcd',
          glyph: '🐘',
          picture: 'The building\'s notice board that everyone trusts because only a majority can change it.',
          difficulty: 'hard', source: 'hellointerview', tags: ['technology', 'rare'],
          hooks: ['**Strongly consistent metadata store for coordination** — leader election, service discovery, configuration, distributed locks. Small data, high trust.'],
          core: 'These are consensus-backed key-value stores. They are for control-plane state, deliberately not for application data volume.',
          signals: ['leader election', 'cluster membership', 'dynamic configuration'],
          pitfalls: ['Storing high-volume application data in them and destroying the consensus quorum\'s throughput.'],
          practice: ['Explain how a service uses etcd for leader election and what happens during a partition.']
        }
      ]
    },

    /* ------------------------------------------------------------ ROOM 5 */
    {
      id: 'patterns',
      label: 'Room 5 · Recurring Patterns',
      glyph: '♻️',
      picture: 'Eight pre-built room kits: recognise the room, drop in the kit.',
      acronym: 'Push · Queue · Lock · Read · Write · Blob · Steps · Geo',
      story: 'Almost every design question is one or two of these eight rooms wearing a product name.',
      technique: 'chunking',
      topics: [
        {
          label: 'Pushing Real-Time Updates',
          glyph: '📲',
          picture: 'A loudspeaker in every room, wired back to one control desk.',
          difficulty: 'medium', source: 'hellointerview', tags: ['pattern', 'high-frequency'],
          hooks: ['**Connection state is the hard part, not the protocol.** You need a registry of which server holds which user\'s connection, and a pub/sub bus so any server can reach any user.'],
          core: 'Client pulls (polling) are simple and wasteful; server pushes (SSE/WebSocket) are efficient and stateful. At scale you add a pub/sub layer so the publishing service does not need to know where a user is connected.',
          signals: ['chat', 'live scores', 'notifications', 'collaborative editing'],
          pitfalls: ['Forgetting delivery guarantees when a client is offline — you still need a durable inbox.'],
          practice: ['Design chat delivery for a user with three devices, one of them offline.']
        },
        {
          label: 'Managing Long-Running Tasks',
          glyph: '⏳',
          picture: 'A cloakroom ticket: you get the stub immediately, the coat is fetched later.',
          difficulty: 'medium', source: 'hellointerview', tags: ['pattern', 'high-frequency'],
          hooks: ['**Accept, enqueue, return an id, poll or push the result.** Never hold an HTTP connection open for a minute-long job.'],
          core: 'Decoupling request acceptance from execution via a queue and worker pool keeps the API responsive, gives you retry and backpressure, and lets you scale workers independently.',
          signals: ['video encoding', 'report generation', 'bulk import', 'image processing'],
          pitfalls: ['No dead-letter queue, so poison messages retry forever.'],
          practice: ['Design a video upload-to-playable pipeline with status visible to the user throughout.']
        },
        {
          label: 'Dealing With Contention',
          glyph: '🎟️',
          picture: 'One concert seat, ten hands reaching — exactly one must close on it.',
          difficulty: 'hard', source: 'hellointerview', tags: ['pattern', 'must-know'],
          hooks: [
            '**Optimistic (version check) when conflict is rare; pessimistic (lock) when it is common.** Say which and why.',
            '**A conditional write in the database beats a distributed lock** whenever you can express it that way — one round trip, no lease expiry problem.'
          ],
          core: 'Contention is resolved either by serialising access (locks, single-partition ownership) or by detecting conflict at commit (compare-and-set, transactions). Distributed locks add lease expiry and fencing problems that a database transaction simply does not have.',
          signals: ['ticket/seat booking', 'inventory decrement', '"two users click at the same time"'],
          pitfalls: ['Read-then-write without a version check — the classic lost update.'],
          practice: ['Design seat reservation with holds that expire, and defend your concurrency control.']
        },
        {
          label: 'Scaling Reads',
          glyph: '📖',
          picture: 'Ten photocopies of the popular book, and the most-borrowed one kept at the desk.',
          difficulty: 'medium', source: 'hellointerview', tags: ['pattern', 'high-frequency'],
          hooks: ['**Index → cache → replicas → CDN**, in that order of cheapness. Most "scale reads" answers should start with "first, is the query indexed?"'],
          core: 'Reads scale by adding copies at successively wider layers. Each layer adds staleness, so the design question is which layer\'s staleness the product tolerates.',
          signals: ['read-heavy product', '"a million users view this"', 'p99 latency questions'],
          pitfalls: ['Adding replicas without addressing replication lag for read-your-writes.'],
          practice: ['Take a product page at 100k RPS and place each caching layer with an explicit TTL.']
        },
        {
          label: 'Scaling Writes',
          glyph: '✍️',
          picture: 'Many tills instead of one, plus a habit of batching small purchases.',
          difficulty: 'hard', source: 'hellointerview', tags: ['pattern', 'must-know'],
          hooks: ['**Shard, batch, or absorb.** Partition the keyspace, batch small writes into bigger ones, or put a queue in front to absorb bursts.'],
          core: 'Writes cannot be cached away, so scaling them means either splitting the keyspace or reducing write count. Absorbing with a log lets you smooth spikes at the cost of write visibility delay.',
          signals: ['high-volume ingestion', 'metrics/telemetry', '"black friday spike"'],
          pitfalls: ['Sharding by a key with skew (celebrity users, today\'s date) and creating a hot partition.'],
          practice: ['Design metric ingestion at 1M writes/sec and state where batching happens.']
        },
        {
          label: 'Multi-Step Processes & Sagas',
          glyph: '🪜',
          picture: 'A relay race where every runner also knows how to run backwards.',
          difficulty: 'hard', source: 'hellointerview', tags: ['pattern', 'senior-signal'],
          hooks: ['**No distributed transaction across services — use a saga with compensating actions.** Each step has an undo, because you cannot roll back someone else\'s database.'],
          core: 'Long multi-service workflows are coordinated by orchestration (a central workflow engine like Temporal) or choreography (services react to events). Orchestration is easier to reason about and debug; choreography couples less but is harder to trace.',
          signals: ['checkout/booking flows', 'order fulfilment', 'anything spanning 3+ services'],
          pitfalls: ['Assuming two-phase commit is available across microservices.'],
          practice: ['Design a trip booking (flight + hotel + car) where the hotel step fails.']
        },
        {
          label: 'Proximity & Geospatial',
          glyph: '📍',
          picture: 'A map cut into tiles, so "near me" means "this tile and its neighbours".',
          difficulty: 'hard', source: 'hellointerview', tags: ['pattern'],
          hooks: ['**Geohash / quadtree / S2 turn 2D proximity into a 1D prefix problem** — then it is just a range scan on a normal index.'],
          core: 'Spatial indexes map nearby points to nearby keys so proximity search becomes a prefix or range query. Edge cases at tile boundaries are handled by also searching neighbouring tiles.',
          signals: ['"find drivers near me"', 'ride hailing', 'restaurant search', 'delivery ETA'],
          pitfalls: ['Ignoring boundary effects — the nearest driver may be one metre over a tile edge.'],
          practice: ['Design driver-matching for Uber, including how driver locations are updated and expired.']
        }
      ]
    },

    /* ------------------------------------------------------------ ROOM 6 */
    {
      id: 'delivery',
      label: 'Room 6 · Delivery Framework',
      glyph: '🎬',
      picture: 'A floor plan you walk the client through, in the same order, every single time.',
      acronym: 'RECAP — Requirements, Entities, Contract, Architecture, Probe',
      story: 'You gather requirements, name the entities, define the API contract, draw the high-level architecture, then probe two components deeply.',
      technique: 'method-of-loci',
      topics: [
        {
          label: 'Requirements & Scoping',
          glyph: '📝',
          picture: 'A short list on a whiteboard that both of you agreed to before any box was drawn.',
          difficulty: 'medium', source: 'hellointerview', tags: ['framework', 'must-know', 'high-frequency'],
          hooks: [
            '**Functional (what it does) then non-functional (how well)** — and get the non-functionals *quantified*: how many users, read:write ratio, latency target, consistency need.',
            '**Explicitly say what is out of scope.** It buys you time and shows judgement rather than omission.'
          ],
          core: 'Scoping controls the entire remaining 40 minutes. Without a stated scale you cannot justify any architectural decision, which makes every later choice look arbitrary.',
          signals: ['First 5-8 minutes of every system design interview'],
          pitfalls: ['Accepting a vague "millions of users" without converting it into RPS and storage.'],
          practice: ['For three classic problems, write the scoping list in under five minutes each.']
        },
        {
          label: 'Numbers To Know & Capacity Maths',
          glyph: '🔢',
          picture: 'A cheat card in your pocket: memory nanoseconds, disk milliseconds, ocean hundreds of milliseconds.',
          difficulty: 'medium', source: 'hellointerview', tags: ['framework', 'must-know'],
          hooks: [
            '**The ladder** — L1 ~1ns, RAM ~100ns, SSD ~100µs, disk seek ~10ms, same-datacentre RTT ~0.5ms, cross-continent RTT ~100-150ms. Everything else is arithmetic.',
            '**1M users × 10 actions/day ≈ 115 RPS average, and peak is ~3-5x average.** Do this conversion out loud; it takes ten seconds and buys enormous credibility.'
          ],
          core: 'Back-of-envelope maths turns hand-waving into engineering. Storage per record × records per day × retention gives you the number that decides whether you shard at all.',
          signals: ['Immediately after requirements, and again before choosing a datastore'],
          pitfalls: ['Designing for peak with average numbers.', 'Forgetting replication multiplies storage by 3.'],
          practice: ['Compute daily storage and peak RPS for a photo-sharing app with 10M DAU.']
        },
        {
          label: 'High-Level Design & Deep Dives',
          glyph: '🔬',
          picture: 'A floor plan first, then a microscope on the two rooms most likely to leak.',
          difficulty: 'hard', source: 'hellointerview', tags: ['framework', 'senior-signal'],
          hooks: [
            '**Boxes and arrows first, always end-to-end** — get one complete flow working before optimising any piece. An incomplete design that is deep in one place scores worse than a complete simple one.',
            '**Then pick two deep dives and go all the way down.** Senior candidates are separated from mid-level here: depth on the bottleneck, not breadth on everything.'
          ],
          core: 'The deep dive is where you demonstrate the fundamentals from Rooms 1-2. Choose components where a genuine trade-off exists, state the options, pick one, and name what it costs.',
          signals: ['Second half of every system design interview'],
          pitfalls: ['Drifting into a technology you know rather than the one the bottleneck demands.'],
          practice: ['For a design you have done, list the two deep dives you would choose and why.']
        },
        {
          label: 'Bottlenecks, Failure & Operations',
          glyph: '🚨',
          picture: 'The fire plan on the back of the door: what breaks, how you see it, what you do.',
          difficulty: 'hard', source: 'hellointerview', tags: ['framework', 'senior-signal', 'underrated'],
          hooks: [
            '**Close with the failure story** — single points of failure, what happens when each component dies, and how you would know (metrics, alerts, SLOs).',
            '**Name the monitoring you would put in.** Very few candidates do this, and it reads as production experience instantly.'
          ],
          core: 'Availability comes from redundancy plus graceful degradation plus fast detection. Discussing observability and rollout (feature flags, canaries) signals someone who has actually operated a system.',
          signals: ['Last 5-10 minutes', 'any "what could go wrong" prompt'],
          pitfalls: ['Running out of time before this section — budget for it deliberately.'],
          practice: ['For your last design, list the top three failure modes and the metric that would catch each.']
        }
      ]
    }
  ]
};
