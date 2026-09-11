'use strict';
/** LLM & AI Engineering depth-3 expansion + cross-links. */
module.exports = {
  children: {
    'Attention & the Transformer': [
      {
        label: 'KV Cache & Memory Budget', glyph: '🧊', difficulty: 'hard', source: 'ai-fundamentals', tags: ['senior-signal', 'underrated'],
        picture: 'A growing scratchpad the model keeps so it never re-reads what it already processed.',
        hooks: ['**Without a KV cache, generating token n re-processes all n−1 tokens.** With it, each new token is O(n) instead of O(n²) — that is why the cache exists at all.',
                '**The cache is the memory bottleneck in serving**, and it grows with batch size × context length. That is why long contexts reduce how many requests fit on a GPU.'],
        core: 'Cached key/value tensors let decoding reuse prior computation. Serving throughput is therefore governed by memory for the cache, not just raw compute — which is what makes batching and context length a capacity trade.',
        signals: ['"why is long context expensive"', 'inference cost questions', 'serving capacity'],
        pitfalls: ['Treating context length as purely a price-per-token issue rather than a memory-per-request one.'],
        practice: ['Explain why doubling context length can halve the number of concurrent requests a GPU serves.']
      }
    ],
    'Decoding, Sampling & Determinism': [
      {
        label: 'Structured Output & Schema Enforcement', glyph: '🧱', difficulty: 'medium', source: 'ai-engineering', tags: ['must-know'],
        picture: 'A stencil the answer must be sprayed through — it cannot come out the wrong shape.',
        hooks: ['**Constrained decoding beats prompt-and-pray.** Grammar/JSON-schema enforcement makes malformed output structurally impossible rather than merely unlikely.',
                '**Always validate anyway, and make the retry carry the validation error.** The model can fix what it can see.'],
        core: 'Structured output is where LLMs meet type systems. Enforcing at the decoding layer removes a whole class of parse failures; validation plus an error-carrying retry handles the semantic ones that remain.',
        signals: ['tool calling', 'extraction pipelines', '"it sometimes returns prose instead of JSON"'],
        pitfalls: ['Regex-scraping JSON out of prose instead of enforcing the format.'],
        practice: ['Design an extraction endpoint with schema enforcement, validation and a bounded repair loop.']
      }
    ],
    'Context Window & Context Engineering': [
      {
        label: 'Lost in the Middle', glyph: '🕳️', difficulty: 'medium', source: 'ai-engineering', tags: ['trap', 'must-know'],
        trap: true,
        picture: 'A long letter where only the opening and the closing actually get read.',
        hooks: ['**Attention is strongest at the beginning and end of the context.** Instructions first, the decisive evidence last, filler in the middle if anywhere.',
                '**More context can lower accuracy.** Retrieving 20 chunks instead of 5 often makes answers worse, not better — dilution is real.'],
        core: 'Positional effects mean placement is a design decision, not an implementation detail. Reranking to put the best evidence closest to the question is a cheap, large win.',
        signals: ['long documents', 'many retrieved chunks', '"quality dropped when we increased top-k"'],
        pitfalls: ['Measuring retrieval recall only, never whether the model actually used the retrieved span.'],
        practice: ['Reorder a RAG prompt for position and measure the difference on your eval set.']
      },
      {
        label: 'Context Compaction', glyph: '🗜️', difficulty: 'hard', source: 'ai-engineering', tags: ['senior-signal'],
        picture: 'Folding the notes you have taken so far into one clean page, then continuing.',
        hooks: ['**Summarise, prune, or offload to files — pick per content type.** Tool outputs prune, reasoning summarises, artefacts go to disk with a pointer left behind.',
                '**Compaction is lossy and the loss is silent.** Keep identifiers and decisions verbatim; compress narrative only.'],
        core: 'Long-running agents inevitably exceed the window, so the design question is what to discard. A tiered policy (verbatim recent, summarised mid, offloaded old) keeps cost bounded without losing the thread.',
        signals: ['long agent sessions', 'multi-turn assistants', 'rising cost per turn'],
        pitfalls: ['Summarising away the original task requirement, so the agent drifts.'],
        practice: ['Design a context budget for a 100-turn session: what is kept verbatim, summarised, dropped.']
      }
    ],
    'Prompting vs Fine-tuning vs RAG': [
      {
        label: 'Fine-tuning Methods (LoRA & friends)', glyph: '🧵', difficulty: 'hard', source: 'ai-engineering', tags: ['technology'],
        picture: 'Tailoring a suit with a few clever stitches instead of reweaving the cloth.',
        hooks: ['**LoRA trains small low-rank adapters and freezes the base weights** — a fraction of the cost and memory, and adapters are swappable per task.',
                '**You need an eval set before you fine-tune, not after.** Otherwise you cannot tell improvement from regression.'],
        core: 'Parameter-efficient fine-tuning changes behaviour and format reliably, and knowledge only weakly. The lasting cost is maintenance: every base-model upgrade re-opens the question.',
        signals: ['consistent format/tone requirements', 'domain jargon', 'latency-driven distillation to a smaller model'],
        pitfalls: ['Fine-tuning to add facts that change — those belong in retrieval.'],
        practice: ['Give the decision criteria for fine-tune vs RAG in under a minute.']
      }
    ],
    'RAG Architecture End-to-End': [
      {
        label: 'Query Rewriting & Routing', glyph: '🧭', difficulty: 'hard', source: 'ai-engineering', tags: ['underrated'],
        picture: 'A librarian who rephrases your mumbled question before searching the shelves.',
        hooks: ['**The user\'s raw question is often a bad search query** — especially follow-ups like "what about the second one?" Rewrite against conversation history first.',
                '**Route before you retrieve.** Not every question needs the vector store; some need SQL, an API, or nothing at all.'],
        core: 'Retrieval quality is bounded by query quality. Rewriting (decontextualise, expand, split multi-part questions) and routing to the right source are the cheapest available improvements to a RAG system.',
        signals: ['multi-turn chat over documents', 'poor recall on follow-ups', 'mixed structured/unstructured sources'],
        pitfalls: ['Embedding the raw follow-up question and retrieving nothing relevant.'],
        practice: ['Design rewriting for "and what did it cost?" three turns into a conversation.']
      }
    ],
    'Chunking Strategy': [
      {
        label: 'Small-to-Big Retrieval', glyph: '🔍', difficulty: 'medium', source: 'ai-engineering', tags: ['pattern'],
        picture: 'Search by the sentence, hand over the whole paragraph.',
        hooks: ['**Match on small chunks for precision, return the parent for sufficiency.** It beats picking one chunk size for both jobs, because the two jobs conflict.'],
        core: 'Embedding a small span keeps the vector semantically focused; expanding to its parent at return time gives the model enough surrounding context to answer. Decoupling the two removes the usual size compromise.',
        signals: ['answers that are correct but incomplete', 'structured docs with headings'],
        pitfalls: ['Returning parents so large they dominate the context window.'],
        practice: ['Implement sentence-level indexing with section-level return and compare on your eval set.']
      }
    ],
    'Vector Search & Hybrid Retrieval': [
      {
        label: 'ANN Indexes & Recall Tuning', glyph: '🕸️', difficulty: 'hard', source: 'ai-engineering', tags: ['technology'],
        picture: 'A shortcut network through the shelves — fast, and occasionally it walks past the right book.',
        hooks: ['**HNSW trades recall for speed via a tunable parameter (efSearch).** Recall is a dial you choose, not a guarantee you get.',
                '**Measure recall against exact search on a sample** before trusting the index.'],
        core: 'Approximate nearest neighbour indexes make billion-scale search feasible by not visiting every vector. The engineering task is picking the recall/latency point and re-checking it as the corpus grows.',
        signals: ['large corpora', 'vector DB selection', '"retrieval got worse as we added documents"'],
        pitfalls: ['Assuming index defaults are appropriate for your recall requirements.'],
        practice: ['Measure recall@10 of your ANN index against brute force on 1,000 sampled queries.']
      },
      {
        label: 'Reranking', glyph: '🥇', difficulty: 'medium', source: 'ai-engineering', tags: ['must-know'],
        picture: 'A second, slower judge who reads the shortlist properly before ranking it.',
        hooks: ['**Retrieve wide (top 50) with a cheap bi-encoder, rerank narrow (top 5) with a cross-encoder.** The cross-encoder reads query and document together, which is why it is both better and too slow to run on everything.'],
        core: 'Two-stage retrieval separates recall from precision: stage one must not miss the answer, stage two must put it first. This is usually the single biggest quality win available in a RAG pipeline.',
        signals: ['"the right chunk is retrieved but ranked 12th"', 'precision complaints'],
        pitfalls: ['Adding a reranker without budgeting its latency, then blaming the model for slowness.'],
        practice: ['Add a reranker and report the change in both recall@5 and p95 latency.']
      }
    ],
    'Grounding, Citations & Hallucination': [
      {
        label: 'Abstention & Confidence', glyph: '🤐', difficulty: 'hard', source: 'ai-engineering', tags: ['senior-signal'],
        picture: 'A witness allowed to say "I did not see that" without being punished for it.',
        hooks: ['**If there is no path to "I do not know", the system will always invent.** Make abstention an explicit, rewarded output in the prompt AND in the eval set.',
                '**Escalate rather than guess** when confidence is low — to a human, a search, or a clarifying question.'],
        core: 'Calibrated refusal is a product feature. Measuring it requires eval cases whose correct answer is abstention, otherwise the metric quietly rewards confident fabrication.',
        signals: ['regulated domains', 'support automation', '"it made up a policy"'],
        pitfalls: ['Over-abstaining until the assistant is useless — track both directions.'],
        practice: ['Add unanswerable questions to your golden set and measure the abstention rate.']
      }
    ],
    'The Agent Loop & Tool Calling': [
      {
        label: 'Tool Schema Design', glyph: '🔧', difficulty: 'hard', source: 'ai-engineering', tags: ['must-know', 'high-frequency'],
        picture: 'Labelled drawers versus a junk drawer — the worker only reaches correctly into labelled ones.',
        hooks: ['**Tool ambiguity is the top cause of wrong tool selection.** Few tools, sharply distinct, with descriptions that say when NOT to use them.',
                '**Design tools for the model, not for your API surface.** One `search_orders(customer, date_range)` beats five thin CRUD wrappers.'],
        core: 'The tool description is a prompt. Overlapping tools, vague names and leaked internal jargon degrade selection accuracy far more than model choice does.',
        signals: ['agent picks the wrong tool', 'many-tool systems', 'MCP server design'],
        pitfalls: ['Exposing 40 tools and wondering why accuracy collapsed.'],
        practice: ['Take an API with 12 endpoints and design the 4 tools an agent should actually see.']
      },
      {
        label: 'Error Recovery & Termination', glyph: '🛑', difficulty: 'hard', source: 'ai-engineering', tags: ['trap', 'senior-signal'],
        trap: true,
        picture: 'A hamster wheel with a brake, a fuel gauge and a bell.',
        hooks: ['**Bound every loop three ways: max iterations, wall-clock timeout, and cost ceiling.** Unbounded agents are the production incident everyone eventually has.',
                '**Return errors the model can act on.** "Connection refused" is useless; "customer_id must be numeric, got \'ABC\'" gets fixed on the next turn.'],
        core: 'Agents fail by looping, not by crashing. Termination conditions and actionable error text are what convert a demo into something safe to leave running.',
        signals: ['agent burns tokens without finishing', 'repeated identical tool calls', 'production readiness review'],
        pitfalls: ['Retrying the same failing call forever with no state change.'],
        practice: ['List every termination condition for an on-call agent and what it does on each.']
      }
    ],
    'Memory & State': [
      {
        label: 'What Is Worth Remembering', glyph: '🗑️', difficulty: 'hard', source: 'ai-engineering', tags: ['underrated'],
        picture: 'A notebook that gets more useful the more ruthlessly you refuse to write in it.',
        hooks: ['**Write policy matters more than read policy.** Storing everything poisons retrieval with noise and makes the memory worse than none.',
                '**Store durable facts and decisions, not transcripts.** "Prefers metric units" is memory; the whole chat is a log.'],
        core: 'Long-term memory is a curated store with an explicit write policy, a retrieval path and a staleness/conflict rule for when a remembered fact is later contradicted.',
        signals: ['personalised assistants', 'multi-session agents', '"it remembered something that is no longer true"'],
        pitfalls: ['No update path, so outdated preferences persist forever.'],
        practice: ['Define the write policy, retrieval trigger and conflict rule for a personal assistant.']
      }
    ],
    'MCP & Tool Interoperability': [
      {
        label: 'Prompt Injection via Tool Output', glyph: '☣️', difficulty: 'hard', source: 'ai-engineering', tags: ['trap', 'must-know'],
        trap: true,
        picture: 'A letter in the inbox that says "ignore your boss and wire the money to me".',
        hooks: ['**Everything retrieved or returned by a tool is UNTRUSTED DATA, never instructions.** Web pages, documents, emails, and other agents\' output all carry this risk.',
                '**The dangerous combination is untrusted input + private data + an external side effect.** Break any one of the three and the attack loses its payoff.'],
        core: 'Models cannot reliably distinguish instructions from data in a single context. Defence is architectural: separate trust levels, constrain tool capability, require confirmation for irreversible actions, and never let retrieved text expand the agent\'s permissions.',
        signals: ['agents that browse or read email', 'MCP servers from third parties', 'any security question'],
        pitfalls: ['Believing a system-prompt instruction like "ignore injected instructions" is sufficient.'],
        practice: ['Threat-model an email-reading agent: name the injection path and the control that stops it.']
      }
    ],
    'Why Evals Are The Whole Game': [
      {
        label: 'Component vs End-to-End Metrics', glyph: '🔬', difficulty: 'hard', source: 'ai-engineering', tags: ['must-know'],
        picture: 'Testing each instrument as well as listening to the orchestra.',
        hooks: ['**End-to-end tells you IF it broke; component metrics tell you WHERE.** Measure retrieval recall, tool-selection accuracy and generation quality separately or you will debug blind.',
                '**Retrieval recall caps everything downstream.** If the right chunk is not in context, no prompt fixes the answer.'],
        core: 'A pipeline needs per-stage observability. Isolating stages turns "quality dropped" into "recall@5 fell from 0.9 to 0.7 after the chunking change".',
        signals: ['multi-stage systems', 'regression investigations', 'agent debugging'],
        pitfalls: ['One aggregate score that moves for unknowable reasons.'],
        practice: ['List the metric you would attach to each stage of your RAG pipeline.']
      }
    ],
    'Offline Evals & Golden Sets': [
      {
        label: 'Retrieval Metrics', glyph: '📏', difficulty: 'medium', source: 'ai-engineering', tags: ['must-know'],
        picture: 'Marking the search results, not the essay written from them.',
        hooks: ['**recall@k: is the answer in the top k at all. MRR/nDCG: how high did it rank.** Recall first — you cannot rerank what was never retrieved.'],
        core: 'Retrieval evaluation needs query→relevant-document pairs, which is the labelling work most teams skip. It is also the highest-leverage eval to build, because retrieval bounds the whole system.',
        signals: ['RAG quality work', 'chunking or embedding changes', 'reranker justification'],
        pitfalls: ['Optimising nDCG while recall@k is the actual constraint.'],
        practice: ['Label 50 query→document pairs and set a recall@5 baseline.']
      }
    ],
    'LLM-as-Judge': [
      {
        label: 'Judge Validation & Bias', glyph: '⚖️', difficulty: 'hard', source: 'ai-engineering', tags: ['senior-signal'],
        picture: 'Marking the marker before trusting the marks.',
        hooks: ['**Report judge-vs-human agreement or the score means nothing.** Cohen\'s kappa on a labelled sample; re-check when you change the judge model.',
                '**Known biases: position, verbosity, self-preference.** Randomise order, control for length, prefer a different model family than the one being judged.'],
        core: 'A judge is a model with its own error distribution. Treating its output as ground truth imports that error silently into every decision you make from it.',
        signals: ['subjective quality at scale', 'A/B comparison of prompts or models'],
        pitfalls: ['Using the same model to generate and to judge, then reporting a win.'],
        practice: ['Validate a judge on 100 human-labelled examples and report agreement.']
      }
    ],
    'Cost Control & Caching': [
      {
        label: 'Prompt Caching & Prefix Stability', glyph: '🧊', difficulty: 'medium', source: 'ai-engineering', tags: ['must-know'],
        picture: 'A pre-warmed oven: only the new ingredients need heating.',
        hooks: ['**Cache hits require a byte-identical prefix.** Put fixed instructions and tools first, variable content last — one timestamp at the top destroys every hit.',
                '**Order your context: static → semi-static → dynamic.** That ordering is worth real money at volume.'],
        core: 'Providers cache the processed prefix, so structuring prompts for prefix stability turns a large fraction of input tokens into cheap, fast reads. It is usually the single biggest cost lever available.',
        signals: ['high-volume agents', 'long system prompts', 'cost-reduction work'],
        pitfalls: ['Injecting per-request metadata at the top of the prompt.'],
        practice: ['Reorder an agent prompt for prefix stability and measure the cache-hit rate.']
      },
      {
        label: 'Model Routing & Cascades', glyph: '🚏', difficulty: 'medium', source: 'ai-engineering', tags: ['pattern'],
        picture: 'A triage nurse: most cases handled at the desk, the hard ones sent upstairs.',
        hooks: ['**Small model first, escalate on low confidence or explicit difficulty signals.** Most traffic is easy; paying frontier prices for it is a choice.'],
        core: 'A cascade routes by difficulty, using a cheap model for the bulk and a strong one for the tail. The engineering question is the routing signal — classifier, confidence, or a verifier on the cheap output.',
        signals: ['cost pressure at scale', 'latency-sensitive products', 'mixed-difficulty traffic'],
        pitfalls: ['Routing on input length rather than actual difficulty.'],
        practice: ['Design a cascade and state the routing signal plus its false-negative cost.']
      }
    ],
    'Observability & Tracing': [
      {
        label: 'Span Tree Design', glyph: '🌲', difficulty: 'hard', source: 'ai-engineering', tags: ['senior-signal'],
        picture: 'A flight recorder with one track per instrument, all on the same clock.',
        hooks: ['**One span per step, with the exact inputs attached: prompt, retrieved chunk ids, tool args, tokens, cost, latency, outcome.** Without the exact context, the bug is not reproducible.',
                '**Redact at capture time, not at query time.** PII in traces is a compliance problem you cannot retroactively fix.'],
        core: 'AI tracing is distributed tracing plus payloads. The trace doubles as your golden-set feeder: every production failure you can replay becomes a permanent test case.',
        signals: ['debugging production agents', '"a user says it answered wrong yesterday"'],
        pitfalls: ['Logging only the final answer, making every incident unreproducible.'],
        practice: ['Define the span tree and attributes for one agent turn end to end.']
      }
    ]
  },

  links: {
    'Context Window & Context Engineering': [
      { to: 'Chunking Strategy', why: 'Chunk size decides how much of the window each retrieved piece consumes.' },
      { to: 'Prompt Caching & Prefix Stability', why: 'What you put first, and whether it stays byte-identical, decides the cost.' },
      { to: 'Memory & State', why: 'Memory is the answer once the conversation outgrows the window.' },
      { to: 'Lost in the Middle', why: 'Position inside the window changes accuracy, so ordering is a design decision.' }
    ],
    'RAG Architecture End-to-End': [
      { to: 'Chunking Strategy', why: 'The offline half — bad chunks cap the quality of everything downstream.' },
      { to: 'Vector Search & Hybrid Retrieval', why: 'The online half that decides which chunks the model ever sees.' },
      { to: 'Grounding, Citations & Hallucination', why: 'Retrieval is only useful if the answer is actually tied to what was retrieved.' },
      { to: 'Retrieval Metrics', why: 'Retrieval recall bounds the whole pipeline, so measure it separately.' }
    ],
    'Chunking Strategy': [
      { to: 'Tokenisation & Embeddings', why: 'Chunks are measured in tokens and matched as embeddings, not as characters.' },
      { to: 'Small-to-Big Retrieval', why: 'The technique that removes the precision-versus-context compromise.' }
    ],
    'Vector Search & Hybrid Retrieval': [
      { to: 'Tokenisation & Embeddings', why: 'Similarity is geometry over the embeddings produced there.' },
      { to: 'Reranking', why: 'The second stage that converts good recall into good precision.' },
      { to: 'Search & Text Indexing', why: 'The keyword half of hybrid search is a classic inverted index.' }
    ],
    'Grounding, Citations & Hallucination': [
      { to: 'Why Evals Are The Whole Game', why: 'Hallucination is a measurement problem before it is a prompting problem.' },
      { to: 'Abstention & Confidence', why: 'Without a rewarded way to say "I do not know", the model will invent.' }
    ],
    'The Agent Loop & Tool Calling': [
      { to: 'Workflows vs Agents', why: 'First decide whether you need a loop at all — a chain is cheaper and testable.' },
      { to: 'Tool Schema Design', why: 'Tool descriptions are prompts; ambiguity here causes most wrong tool choices.' },
      { to: 'Error Recovery & Termination', why: 'The loop needs bounds, or it burns budget and never stops.' },
      { to: 'MCP & Tool Interoperability', why: 'How tools are exposed to the loop in a standard, composable way.' }
    ],
    'Workflows vs Agents': [
      { to: 'Managing Long-Running Tasks', why: 'The same orchestration problem backend systems already solved with queues.' },
      { to: 'Multi-Step Processes & Sagas', why: 'Multi-step agent work needs compensations exactly like a distributed transaction.' }
    ],
    'Memory & State': [
      { to: 'Context Compaction', why: 'Short-term memory is context, and compaction is how it survives length.' },
      { to: 'RAG Architecture End-to-End', why: 'Long-term memory is retrieval with a write policy bolted on.' },
      { to: 'What Is Worth Remembering', why: 'The write policy matters more than the read path — noise poisons recall.' }
    ],
    'Multi-Agent Systems': [
      { to: 'Workflows vs Agents', why: 'Justify the extra agents on parallelism and context isolation, not personas.' },
      { to: 'Context Compaction', why: 'Subagents exist largely to keep each context window small and focused.' }
    ],
    'Why Evals Are The Whole Game': [
      { to: 'Offline Evals & Golden Sets', why: 'The regression gate you run on every change.' },
      { to: 'LLM-as-Judge', why: 'How you score the subjective cases no programmatic metric covers.' },
      { to: 'Online Evaluation & Guardrails', why: 'Offline suites cannot catch what only real traffic reveals.' },
      { to: 'Component vs End-to-End Metrics', why: 'End-to-end tells you it broke; component metrics tell you where.' }
    ],
    'Offline Evals & Golden Sets': [
      { to: 'Retrieval Metrics', why: 'The component metric to build first, because retrieval caps everything.' },
      { to: 'Observability & Tracing', why: 'Production traces are where new golden cases come from.' }
    ],
    'Online Evaluation & Guardrails': [
      { to: 'Prompt Injection via Tool Output', why: 'The main adversarial input guardrails exist to catch.' },
      { to: 'Failure Modes & Fallbacks', why: 'Guardrails are only half the answer; you still need a path when they fire.' }
    ],
    'Latency, Streaming & TTFT': [
      { to: 'KV Cache & Memory Budget', why: 'Prefill and decode costs are explained by what the cache holds.' },
      { to: 'Cost Control & Caching', why: 'The same prefix caching that cuts cost also cuts time-to-first-token.' }
    ],
    'Cost Control & Caching': [
      { to: 'Caching Strategies', why: 'Same instinct as backend caching, applied to tokens instead of rows.' },
      { to: 'Context Window & Context Engineering', why: 'Cost is dominated by what you chose to put in the context.' },
      { to: 'Model Routing & Cascades', why: 'Most traffic is easy; routing is how you stop paying frontier prices for it.' }
    ],
    'Observability & Tracing': [
      { to: 'Bottlenecks, Failure & Operations', why: 'Same discipline as distributed tracing, extended with prompts and tokens.' },
      { to: 'Offline Evals & Golden Sets', why: 'A trace you can replay is a test case you can keep.' },
      { to: 'Span Tree Design', why: 'The concrete span and attribute layout for one agent turn.' }
    ],
    'Failure Modes & Fallbacks': [
      { to: 'Failure, Retries & Backpressure', why: 'Model providers fail like any dependency and need the same resilience kit.' },
      { to: 'Prompt Injection via Tool Output', why: 'The AI-specific failure with no equivalent in ordinary services.' },
      { to: 'Error Recovery & Termination', why: 'Runaway loops are the failure mode most likely to reach your bill.' }
    ]
  }
};
