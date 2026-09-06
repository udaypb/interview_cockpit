'use strict';
/** System Design depth-3 expansion + cross-links. */
module.exports = {
  children: {
    'Processes, Threads & Concurrency': [
      {
        label: 'Thread Pool Sizing & Blocking IO', glyph: '🍳', difficulty: 'hard', source: 'cs-fundamentals', tags: ['fundamental', 'trap'],
        trap: true,
        picture: 'Cooks standing idle at the pass, all waiting on one slow oven.',
        hooks: ['**CPU-bound ⇒ pool ≈ core count. IO-bound ⇒ far larger, or go async.** Sizing an IO pool by cores is why services sit at 5% CPU and still time out.',
                '**One slow dependency exhausts the pool and takes down unrelated endpoints.** That is the cascading-failure story interviewers want; bulkheads (separate pools per dependency) are the fix.'],
        core: 'A blocked thread holds memory and a scheduler slot while doing nothing. Little\'s Law gives the needed concurrency: threads ≈ arrival rate × latency, which is why a 200ms dependency at 500 rps needs ~100 in-flight requests.',
        signals: ['"handle 10k concurrent connections"', '"why is throughput flat while CPU is idle"'],
        pitfalls: ['Unbounded queues in front of a pool — they convert a fast failure into an invisible latency pile-up.'],
        practice: ['Compute the pool size for 500 rps at 200ms, then explain what happens at 400ms.']
      }
    ],
    'Networking: DNS → TCP → TLS → HTTP': [
      {
        label: 'TCP vs UDP', glyph: '📮', difficulty: 'medium', source: 'cs-fundamentals', tags: ['fundamental'],
        picture: 'Registered post with signatures, next to a postcard thrown over the fence.',
        hooks: ['**Ordering and retransmission are the cost, not the benefit, for real-time media.** A late video frame is worse than a lost one — which is why voice, gaming and QUIC choose UDP.'],
        core: 'TCP guarantees ordered, reliable delivery via sequence numbers and retransmission, which introduces head-of-line blocking. UDP gives you datagrams and leaves recovery to the application.',
        signals: ['video/voice', 'gaming', 'DNS', '"why is QUIC on UDP"'],
        pitfalls: ['Claiming UDP is "faster" in throughput — it is lower latency under loss, not inherently faster.'],
        practice: ['Justify the protocol for a video call, a file upload and a DNS lookup.']
      },
      {
        label: 'HTTP/1.1 vs 2 vs 3', glyph: '🚦', difficulty: 'medium', source: 'cs-fundamentals', tags: ['fundamental', 'underrated'],
        picture: 'One lane, then many lanes on one road, then many lanes on separate roads.',
        hooks: ['**1.1 = one request at a time per connection; 2 = multiplexed streams on one TCP connection; 3 = the same over QUIC/UDP, removing TCP head-of-line blocking.**'],
        core: 'HTTP/2 solved application-level head-of-line blocking but inherited TCP\'s: one lost packet stalls every stream. HTTP/3 moves to QUIC so loss on one stream does not block the others, and connection setup folds TLS into the handshake.',
        signals: ['front-end latency questions', 'CDN configuration', 'mobile/lossy networks'],
        pitfalls: ['Saying HTTP/2 eliminates head-of-line blocking without the TCP-level caveat.'],
        practice: ['Explain why HTTP/2 helps far less on a lossy mobile network than on fibre.']
      }
    ],
    'Load Balancing': [
      {
        label: 'Health Checks & Connection Draining', glyph: '🩺', difficulty: 'medium', source: 'hellointerview', tags: ['operations', 'trap'],
        trap: true,
        picture: 'A doctor who only checks the patient is breathing, never whether they can stand.',
        hooks: ['**A shallow health check (process alive) keeps routing traffic to a node that cannot reach its database.** Deep checks test dependencies — but must not cascade, or one slow DB marks the whole fleet unhealthy.',
                '**Draining before deploy** — stop new connections, let in-flight finish, then terminate. Skipping it is why deploys show up as error spikes.'],
        core: 'Health checking is the control loop for availability. Too shallow and you route into failure; too deep and correlated dependency blips remove your entire fleet at once.',
        signals: ['"zero-downtime deploys"', '"why did errors spike during rollout"'],
        pitfalls: ['Health check timeouts longer than the LB\'s interval, so failures are detected far too late.'],
        practice: ['Design a health check that catches a broken DB connection without fleet-wide cascade.']
      }
    ],
    'API Design, Idempotency & Rate Limiting': [
      {
        label: 'Idempotency Keys', glyph: '🎫', difficulty: 'hard', source: 'hellointerview', tags: ['must-know', 'high-frequency'],
        picture: 'A numbered cloakroom stub: hand it over twice, you still get one coat.',
        hooks: ['**Client generates the key, the server stores the result against it.** Second request with the same key returns the stored response instead of doing the work again.',
                '**Store the response, not just "seen"** — the retry needs an answer, and it must be the same answer.'],
        core: 'At-least-once delivery is the reality of networks, so exactly-once *effects* are achieved at the application layer by deduplicating on a client-supplied key within a retention window.',
        signals: ['payments', 'order creation', '"what if the client retries after a timeout"'],
        pitfalls: ['A race where two concurrent requests with the same key both pass the check — needs a unique constraint or conditional write, not a read-then-write.'],
        practice: ['Design POST /payments so that arbitrary retries never double-charge.']
      },
      {
        label: 'Rate Limiting Algorithms', glyph: '🪣', difficulty: 'medium', source: 'hellointerview', tags: ['pattern'],
        picture: 'A bucket filling at a steady drip that you can scoop from in bursts.',
        hooks: ['**Token bucket allows bursts; leaky bucket smooths output; sliding window log is exact but memory-hungry; fixed window is cheap but lets 2x through at the boundary.**',
                '**Name the boundary flaw of fixed windows** — it is the detail that separates a memorised answer from an understood one.'],
        core: 'All rate limiters trade accuracy against memory and coordination cost. Distributed limiting adds the question of whether counters are per-node (cheap, loose) or shared in Redis (accurate, a round trip).',
        signals: ['"protect the API"', '"prevent abuse"', 'tiered API plans'],
        pitfalls: ['Per-node counters silently allowing N× the intended limit across N servers.'],
        practice: ['Implement a sliding-window limiter with a Redis sorted set and state its memory cost.']
      }
    ],
    'Consistency Models': [
      {
        label: 'Read-Your-Writes in Practice', glyph: '🪞', difficulty: 'hard', source: 'distributed-systems', tags: ['senior-signal'],
        picture: 'Posting a comment and refreshing to find it missing — the bug users always report.',
        hooks: ['**Three implementations: pin the session to the primary for N seconds, route by a write timestamp, or read from the cache you just wrote.** Naming a concrete mechanism is the senior answer.'],
        core: 'Replication lag means a read served by a follower may predate your own write. Read-your-writes is the weakest model that keeps the UI honest, and it is usually enough — full linearizability is rarely required.',
        signals: ['read replicas', '"user says their update did not save"', 'multi-region reads'],
        pitfalls: ['Pinning every user to the primary and destroying the point of having replicas.'],
        practice: ['Fix a stale-profile bug three different ways and compare their cost.']
      }
    ],
    'Replication & Partitioning': [
      {
        label: 'Shard Key Selection & Hot Partitions', glyph: '🔥', difficulty: 'hard', source: 'hellointerview', tags: ['must-know', 'trap'],
        trap: true,
        picture: 'Ten checkouts open and every shopper queuing at the same one.',
        hooks: ['**Monotonic keys (timestamp, auto-increment) send all writes to one shard.** So does the celebrity user. Both are the same bug: skew.',
                '**Fixes: hash the key, add a random suffix for hot entities, or split the hot key across sub-partitions and merge on read.**'],
        core: 'The shard key determines both load distribution and which queries stay single-partition. Cross-shard queries and transactions are the expensive failure mode of a bad choice, and resharding later is painful.',
        signals: ['"scale writes 10x"', '"what is your partition key"', 'celebrity problem'],
        pitfalls: ['Choosing a key that spreads load but forces every read to fan out across all shards.'],
        practice: ['Pick a shard key for chat messages, then explain what breaks for a 1M-member group.']
      },
      {
        label: 'Leader-Follower & Replication Lag', glyph: '🕰️', difficulty: 'medium', source: 'distributed-systems', tags: ['fundamental'],
        picture: 'A head office ledger and branch copies that are always a few minutes behind.',
        hooks: ['**Sync replication trades latency for durability; async trades durability for latency.** Semi-sync (one sync follower) is the common production compromise.'],
        core: 'A single leader accepts writes and streams a log to followers. Failover requires choosing a new leader and risks losing un-replicated writes — which is precisely why quorums and consensus exist.',
        signals: ['read scaling', '"what happens when the primary dies"', 'RPO/RTO discussions'],
        pitfalls: ['Ignoring split-brain during failover — two leaders accepting writes.'],
        practice: ['Walk through a primary failover and name exactly what data can be lost.']
      }
    ],
    'Consensus & Coordination': [
      {
        label: 'Distributed Locks & Fencing', glyph: '🔐', difficulty: 'hard', source: 'distributed-systems', tags: ['senior-signal', 'trap'],
        trap: true,
        picture: 'A key with an expiry, and a doorman who checks the number stamped on it.',
        hooks: ['**A lock with a TTL can expire while the holder is still working (GC pause, slow disk) — two workers then believe they hold it.**',
                '**Fencing token: the lock hands out a monotonically increasing number, and the resource rejects any write with a lower one.** That is the actual fix; the TTL alone is not.'],
        core: 'Distributed locks are leases, not mutexes, so they are subject to timing assumptions that distributed systems do not guarantee. Wherever possible, replace the lock with a conditional write in the datastore.',
        signals: ['"only one worker should process this"', 'cron in a cluster', 'inventory decrement'],
        pitfalls: ['Single-node Redis locks presented as safe; no fencing token on the protected resource.'],
        practice: ['Explain a lock-expiry data-loss scenario, then fix it with fencing.']
      }
    ],
    'Failure, Retries & Backpressure': [
      {
        label: 'Backoff, Jitter & Retry Storms', glyph: '🌪️', difficulty: 'hard', source: 'distributed-systems', tags: ['must-know', 'trap'],
        trap: true,
        picture: 'A thousand people all redialling at exactly the same second.',
        hooks: ['**Exponential backoff WITH jitter.** Without jitter, every client retries in lockstep and you have built a self-inflicted DDoS on your own recovering service.',
                '**Budget retries, do not just cap them** — a retry budget (e.g. max 10% of traffic) prevents a partial outage becoming a total one.'],
        core: 'Retries multiply load exactly when a service is least able to serve it. Backoff spreads them in time, jitter decorrelates clients, and budgets bound the total amplification.',
        signals: ['"downstream is failing"', 'thundering herd', 'post-incident review questions'],
        pitfalls: ['Retrying at every layer of the stack, multiplying attempts geometrically.'],
        practice: ['Trace how a 3-layer stack with 3 retries each turns one request into 27.']
      },
      {
        label: 'Circuit Breakers & Load Shedding', glyph: '🔌', difficulty: 'hard', source: 'distributed-systems', tags: ['senior-signal'],
        picture: 'A fuse that blows on purpose so the house does not burn.',
        hooks: ['**Closed → open → half-open.** Trip on an error-rate threshold, fail fast while open, then probe with a trickle before closing.',
                '**Shedding is choosing who to fail.** Drop low-priority traffic to keep checkout working — degraded on purpose beats down by accident.'],
        core: 'Failing fast preserves the caller\'s threads and gives the failing dependency room to recover. Load shedding makes the degradation deliberate and prioritised rather than random.',
        signals: ['resilience questions', '"how do you prevent cascading failure"', 'SLO discussions'],
        pitfalls: ['A breaker with no half-open probe, so it never recovers without a deploy.'],
        practice: ['Choose what to shed first for an e-commerce site at 3x expected load.']
      }
    ],
    'SQL vs NoSQL & Data Modelling': [
      {
        label: 'Normalisation vs Denormalisation', glyph: '🧩', difficulty: 'medium', source: 'hellointerview', tags: ['fundamental'],
        picture: 'One master copy versus pre-assembled kits on every shelf.',
        hooks: ['**Normalise for write integrity, denormalise for read speed.** Denormalisation is a cache with no invalidation logic — you own the consistency problem you just created.'],
        core: 'Normalisation removes duplication so updates touch one place; denormalisation duplicates so reads touch one place. Fan-out-on-write feeds are the classic denormalised design, and the celebrity account is its classic failure.',
        signals: ['feed design', '"reads are slow because of joins"', 'NoSQL modelling'],
        pitfalls: ['Denormalising before measuring, then discovering the join was never the bottleneck.'],
        practice: ['Design a feed both ways (fan-out on write vs read) and say where each breaks.']
      }
    ],
    'Indexing & Query Performance': [
      {
        label: 'B-Tree vs LSM Tree', glyph: '🌲', difficulty: 'hard', source: 'distributed-systems', tags: ['senior-signal', 'underrated'],
        picture: 'A tidy filing cabinet you edit in place, versus a stack of dated notebooks compacted later.',
        hooks: ['**B-tree: read-optimised, updates in place. LSM: write-optimised, append + compact later.**',
                '**LSM buys write throughput and pays with read amplification and compaction spikes.** That trade explains Cassandra/RocksDB versus Postgres/MySQL.'],
        core: 'B-trees keep data sorted on disk and update pages in place, giving predictable reads. LSM trees batch writes in memory and flush sorted runs, giving sequential writes at the cost of merging on read and background compaction.',
        signals: ['"why is Cassandra good at writes"', 'storage engine choice', 'write-heavy workloads'],
        pitfalls: ['Ignoring compaction as an operational cost — it competes with live traffic for IO.'],
        practice: ['Choose an engine for a metrics store and for a banking ledger, and defend both.']
      },
      {
        label: 'Composite & Covering Indexes', glyph: '🗂️', difficulty: 'medium', source: 'hellointerview', tags: ['fundamental', 'trap'],
        trap: true,
        picture: 'A phone book sorted by surname then first name — useless if you only know the first name.',
        hooks: ['**An index on (a, b) serves queries on `a` and on `a, b` — never on `b` alone.** Left-prefix rule; this is the most common index misunderstanding in interviews.',
                '**A covering index answers the query entirely from the index**, skipping the table lookup — that is where the big wins are.'],
        core: 'Composite index column order defines which query shapes it can serve. Including the selected columns lets the engine avoid touching the heap at all.',
        signals: ['"this query is still slow after I added an index"', 'query plan discussions'],
        pitfalls: ['Adding one index per column instead of one correctly ordered composite.'],
        practice: ['Given three queries, design the minimum set of indexes that serves all of them.']
      }
    ],
    'Caching Strategies': [
      {
        label: 'Invalidation & Eviction', glyph: '🧨', difficulty: 'hard', source: 'hellointerview', tags: ['must-know'],
        picture: 'A desk that quietly throws away whatever you have not touched lately.',
        hooks: ['**TTL is the blunt tool; explicit invalidation is precise and fragile; versioned keys sidestep both.** Bumping a version in the key makes stale entries unreachable and lets them expire naturally.',
                '**LRU is the default, LFU for skewed popularity, TTL-only for data that ages.** Say which and why.'],
        core: 'Invalidation is hard because the cache does not know when the source changed. Event-driven invalidation (or CDC) is the robust answer; versioned keys are the cheap one.',
        signals: ['"how do you keep the cache fresh"', '"a user saw old data"'],
        pitfalls: ['Invalidating on write but not on the admin path that also mutates the record.'],
        practice: ['Design invalidation for a page updated by both a user and a batch job.']
      },
      {
        label: 'Cache Stampede & Hot Keys', glyph: '🐘', difficulty: 'hard', source: 'hellointerview', tags: ['trap', 'senior-signal'],
        trap: true,
        picture: 'One popular key expires and ten thousand requests charge the database at once.',
        hooks: ['**Jitter the TTLs, coalesce concurrent misses behind one fetch, or refresh early in the background.** All three are worth naming.',
                '**Uniform TTLs set at deploy time expire together** — that is a self-inflicted stampede on every rollout.'],
        core: 'A stampede is a correlated-miss problem: the cache removes its own protection at exactly the moment demand is highest. Request coalescing (single-flight) is the cheapest robust fix.',
        signals: ['"the database fell over when the cache expired"', 'flash-sale traffic'],
        pitfalls: ['Only adding a bigger cache instead of fixing the correlation.'],
        practice: ['Protect a single hot product page at 50k rps through a cache expiry.']
      }
    ],
    'Kafka & Event Streaming': [
      {
        label: 'Partitions, Keys & Ordering', glyph: '🔑', difficulty: 'hard', source: 'hellointerview', tags: ['must-know', 'high-frequency'],
        picture: 'Numbered lanes; everything for one customer always uses the same lane.',
        hooks: ['**Ordering is guaranteed per partition, never across the topic.** Need per-user ordering? Partition by user id.',
                '**Partition count caps consumer parallelism and is painful to raise** (it rehashes key→partition mapping). Choose with headroom.'],
        core: 'The partition is the unit of ordering, parallelism and retention. Key selection therefore decides both correctness (ordering) and load distribution, exactly like a shard key.',
        signals: ['"events arrived out of order"', '"scale consumers"', 'per-entity sequencing'],
        pitfalls: ['Assuming global ordering.', 'A key so skewed that one partition lags forever.'],
        practice: ['Design topic and key layout for order events that must stay ordered per customer.']
      },
      {
        label: 'Consumer Groups & Delivery Semantics', glyph: '📬', difficulty: 'hard', source: 'hellointerview', tags: ['must-know'],
        picture: 'Each lane assigned to exactly one worker, with a bookmark showing how far they read.',
        hooks: ['**At-least-once is the default, so consumers must be idempotent.** Exactly-once exists but only within the Kafka transaction boundary.',
                '**Commit the offset AFTER processing, not before.** Before = at-most-once and silent data loss.'],
        core: 'Consumers in a group divide partitions between them and track offsets. Rebalancing on membership change pauses consumption, and offset-commit timing is what determines your delivery guarantee.',
        signals: ['"did we process it twice"', 'consumer lag alerts', 'reprocessing history'],
        pitfalls: ['More consumers than partitions — the extras sit idle forever.'],
        practice: ['Explain how to reprocess last week\'s events without double-charging anyone.']
      }
    ],
    'Cassandra & DynamoDB': [
      {
        label: 'Partition & Clustering Key Design', glyph: '🧭', difficulty: 'hard', source: 'hellointerview', tags: ['must-know'],
        picture: 'An aisle number that gets you there instantly, and shelf order once you arrive.',
        hooks: ['**Partition key = which node. Clustering/sort key = order within it.** Write the queries first, then design the keys backwards from them.',
                '**One table per access pattern is normal here** — duplication is the design, not a smell.'],
        core: 'Single-partition reads are the only predictable operation, so the key pair must encode both the lookup and the ordering the application needs. Anything else becomes a scan.',
        signals: ['"design the table for X"', 'time-series data', 'per-user feeds'],
        pitfalls: ['Unbounded partitions that grow forever — bucket by time to cap them.'],
        practice: ['Design keys for a per-user notification feed with "last 50, newest first".']
      }
    ],
    'PostgreSQL': [
      {
        label: 'Isolation Levels & MVCC', glyph: '🪟', difficulty: 'hard', source: 'cs-fundamentals', tags: ['senior-signal', 'trap'],
        trap: true,
        picture: 'Everyone reading their own photograph of the data, taken the moment they started.',
        hooks: ['**Read committed (the default) does NOT prevent write skew or lost updates.** Two transactions can both read, both decide, and both write.',
                '**Fixes: SELECT FOR UPDATE, a unique constraint, or SERIALIZABLE.** Name one; "we use transactions" is not an answer.'],
        core: 'MVCC lets readers see a consistent snapshot without blocking writers. The isolation level determines which anomalies remain possible, and the defaults are weaker than most engineers assume.',
        signals: ['double-booking', 'balance going negative', '"we wrapped it in a transaction and it still broke"'],
        pitfalls: ['Assuming a transaction implies serializability.'],
        practice: ['Construct a write-skew bug and fix it three ways.']
      }
    ],
    'Pushing Real-Time Updates': [
      {
        label: 'Connection Registry & Fan-out', glyph: '🗼', difficulty: 'hard', source: 'hellointerview', tags: ['senior-signal'],
        picture: 'A switchboard that knows which operator is holding each caller\'s line.',
        hooks: ['**The hard part is "which server holds this user\'s socket?"** A registry (Redis) plus a pub/sub bus lets any server publish to any user without knowing where they are.',
                '**Offline users need a durable inbox** — push is not delivery. Store, then push, then let the client reconcile on reconnect.'],
        core: 'Long-lived connections make servers stateful. Externalising the mapping and broadcasting over pub/sub keeps servers replaceable and avoids sticky-routing every publisher.',
        signals: ['chat', 'multi-device delivery', '"what happens when a server holding 50k sockets dies"'],
        pitfalls: ['Fan-out to a million followers synchronously on the write path.'],
        practice: ['Design delivery for a user with three devices, one offline for a day.']
      }
    ],
    'Managing Long-Running Tasks': [
      {
        label: 'Queues, Workers & Dead Letters', glyph: '☠️', difficulty: 'medium', source: 'hellointerview', tags: ['operations'],
        picture: 'A conveyor with a side bin for parcels that keep jamming the machine.',
        hooks: ['**Without a dead-letter queue, one poison message retries forever and blocks the line.** Cap attempts, then divert and alert.',
                '**Visibility timeout must exceed processing time**, or the same job is handed to a second worker while the first is still running.'],
        core: 'Queues decouple acceptance from execution and give you natural backpressure. The operational contract is delivery semantics, retry limits, and where failures go to be seen.',
        signals: ['background jobs', '"how do you handle a job that keeps failing"'],
        pitfalls: ['No idempotency in the worker, so redelivery duplicates side effects.'],
        practice: ['Design a video-encoding pipeline including failure paths and user-visible status.']
      }
    ],
    'Dealing With Contention': [
      {
        label: 'Optimistic vs Pessimistic Control', glyph: '⚔️', difficulty: 'hard', source: 'hellointerview', tags: ['must-know'],
        picture: 'Checking the version stamp at the till, versus holding the item in your hand the whole time.',
        hooks: ['**Optimistic (compare-and-set on a version) when conflicts are rare; pessimistic (lock the row) when they are common.** Say which regime you are in and why.',
                '**A conditional write beats a distributed lock** whenever the datastore can express it — one round trip and no lease expiry problem.'],
        core: 'Optimistic control detects conflict at commit and retries; pessimistic prevents it by serialising access. Conflict rate and retry cost decide which is cheaper.',
        signals: ['seat booking', 'inventory', 'collaborative editing'],
        pitfalls: ['Optimistic retries under high contention livelocking — throughput collapses.'],
        practice: ['Implement seat holds with expiry and defend your choice of control.']
      }
    ],
    'Multi-Step Processes & Sagas': [
      {
        label: 'Compensating Actions', glyph: '↩️', difficulty: 'hard', source: 'hellointerview', tags: ['senior-signal'],
        picture: 'Every runner in the relay also knows how to run their leg backwards.',
        hooks: ['**You cannot roll back another service\'s database — you can only issue a semantic undo.** Refund, not rollback. Cancel, not delete.',
                '**Compensations must themselves be idempotent and retryable**, because they fail too.'],
        core: 'A saga replaces atomicity with a sequence of local transactions plus compensations. The system passes through inconsistent intermediate states by design, so the UI must be able to express "in progress".',
        signals: ['booking flows', 'checkout across services', '"what if step 3 fails"'],
        pitfalls: ['No compensation for a step that already sent an email or charged a card.'],
        practice: ['Design flight+hotel+car booking where the hotel step fails after payment.']
      }
    ],
    'Numbers To Know & Capacity Maths': [
      {
        label: 'Estimation Walkthrough', glyph: '✏️', difficulty: 'medium', source: 'hellointerview', tags: ['framework', 'must-know'],
        picture: 'The back of an envelope with four numbers on it, done out loud in ninety seconds.',
        hooks: ['**DAU × actions/day ÷ 86,400 = average RPS; peak is 3-5×.** Then bytes/record × records/day × retention × replication = storage.',
                '**Round aggressively and say you are rounding.** 100k seconds/day is close enough to 86,400 and keeps the arithmetic speakable.'],
        core: 'Capacity maths converts a vague scale statement into the numbers that justify every later decision — whether you shard, how many cache nodes, whether one Postgres would do.',
        signals: ['Right after requirements, and again before choosing a datastore'],
        pitfalls: ['Designing for average load.', 'Forgetting replication triples storage.'],
        practice: ['10M DAU photo app: compute peak RPS and yearly storage in under two minutes.']
      }
    ]
  },

  links: {
    'CAP & PACELC': ['Consistency Models', 'Replication & Partitioning'],
    'Consistency Models': ['Replication & Partitioning', 'Caching Strategies', 'Read-Your-Writes in Practice'],
    'Replication & Partitioning': ['Consistent Hashing', 'Shard Key Selection & Hot Partitions', 'Scaling Writes'],
    'Consistent Hashing': ['Cassandra & DynamoDB', 'Caching Strategies'],
    'Consensus & Coordination': ['Dealing With Contention', 'ZooKeeper / etcd'],
    'Failure, Retries & Backpressure': ['API Design, Idempotency & Rate Limiting', 'Circuit Breakers & Load Shedding'],
    'Caching Strategies': ['Scaling Reads', 'Redis', 'Consistency Models'],
    'Indexing & Query Performance': ['Scaling Reads', 'PostgreSQL', 'SQL vs NoSQL & Data Modelling'],
    'Kafka & Event Streaming': ['Managing Long-Running Tasks', 'Stream Processing (Flink) & CDC', 'Scaling Writes'],
    'Scaling Reads': ['Caching Strategies', 'Replication & Partitioning'],
    'Scaling Writes': ['Replication & Partitioning', 'Kafka & Event Streaming'],
    'Dealing With Contention': ['PostgreSQL', 'Distributed Locks & Fencing'],
    'Pushing Real-Time Updates': ['HTTP, WebSockets, SSE & gRPC', 'Redis'],
    'Managing Long-Running Tasks': ['Kafka & Event Streaming', 'Queues, Workers & Dead Letters'],
    'Multi-Step Processes & Sagas': ['Dealing With Contention', 'Idempotency Keys'],
    'Proximity & Geospatial': ['Indexing & Query Performance', 'Redis'],
    'Blob & Object Storage': ['Scaling Reads', 'API Design, Idempotency & Rate Limiting'],
    'Stream Processing (Flink) & CDC': ['Kafka & Event Streaming', 'Search & Text Indexing', 'Caching Strategies'],
    'High-Level Design & Deep Dives': ['Requirements & Scoping', 'Numbers To Know & Capacity Maths'],
    'Bottlenecks, Failure & Operations': ['Failure, Retries & Backpressure', 'Load Balancing']
  }
};
