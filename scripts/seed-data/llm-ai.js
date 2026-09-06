'use strict';
/**
 * LLM & AI Engineering map.
 * Weighted toward the things that actually get probed for AI/agent engineering
 * roles: mechanism (so you can reason, not recite), retrieval, agent design,
 * evaluation, and the production concerns most candidates have never had to face.
 */
module.exports = {
  tab: 'llm-ai',
  prefix: 'AI',
  root: {
    label: 'LLM & AI Engineering',
    subtitle: 'Mechanism → retrieval → agents → evals → production.',
    glyph: '🤖',
    picture: 'A pipeline: tokens in, attention in the middle, tools on the side, evals as the quality gate, traces out the back.',
    acronym: 'MRAEP — Mechanism, Retrieval, Agents, Evals, Production',
    body: [
      '## Memory Hooks',
      '',
      '- **The pipeline** — **M**echanism (what the model actually does), **R**etrieval (what you put in front of it), **A**gents (what it can act on), **E**vals (how you know it works), **P**roduction (what happens at 3am). MRAEP.',
      '- **The separating question** — anyone can describe RAG. What separates candidates is *"how do you know it got better?"* Evaluation is the weakest link in most people\'s answer and the strongest signal you can send.',
      '',
      '## Core Idea',
      '',
      'AI engineering interviews probe whether you treat an LLM as a magic box or as a component with known failure modes, measurable quality, latency and cost budgets, and an operational story. Reason from mechanism and the answers follow.',
      ''
    ].join('\n')
  },

  branches: [
    {
      id: 'mechanism',
      label: 'Room 1 · Model Mechanism',
      glyph: '⚙️',
      picture: 'The engine bay: tokens as fuel, attention as the gearbox.',
      acronym: 'Token · Attend · Predict',
      story: 'Text becomes tokens, tokens become vectors, attention mixes them, and the model predicts one next token at a time — forever.',
      technique: 'elaborative-interrogation',
      topics: [
        {
          label: 'Tokenisation & Embeddings',
          glyph: '🔤',
          picture: 'A shredder that cuts words into familiar scraps, then files each scrap by meaning.',
          difficulty: 'medium', source: 'ai-fundamentals', tags: ['fundamental', 'must-know'],
          hooks: [
            '**The model never sees your text** — it sees token ids. That is why it miscounts letters, why non-English costs more tokens, and why "strawberry" trips it up.',
            '**Embeddings put meaning in geometry** — similar meaning, nearby vectors. Cosine similarity is just "do these point the same way".'
          ],
          core: 'Subword tokenisation (BPE and friends) balances vocabulary size against sequence length. Embeddings map tokens (and, separately, whole documents) into a vector space where distance approximates semantic relatedness — the basis of every retrieval system.',
          signals: ['cost/latency estimation', '"why did it fail on this input"', 'anything retrieval-related'],
          pitfalls: ['Comparing embeddings from two different models.', 'Assuming token count equals word count when budgeting cost.'],
          practice: ['Estimate the token cost of a 10-page document and the resulting price per request.']
        },
        {
          label: 'Attention & the Transformer',
          glyph: '👁️',
          picture: 'Every word in the sentence looking at every other word and deciding who matters.',
          difficulty: 'hard', source: 'ai-fundamentals', tags: ['fundamental', 'must-know'],
          hooks: [
            '**Query, Key, Value = "what am I looking for / what do I offer / what do I contribute".** Attention is a soft dictionary lookup, weighted by relevance.',
            '**Cost is quadratic in sequence length** — doubling context roughly quadruples attention compute. That single fact explains context limits, chunking, and why long contexts are expensive.'
          ],
          core: 'Self-attention lets each position build a representation weighted by every other position, which is what captures long-range dependencies. Multiple heads attend to different relationships in parallel; stacked layers build increasingly abstract features.',
          signals: ['"explain how an LLM works"', 'context window trade-offs', 'latency questions'],
          pitfalls: ['Saying attention is O(n) — the quadratic term is usually the point of the question.'],
          practice: ['Explain attention to a backend engineer in 90 seconds without using the word "transformer".']
        },
        {
          label: 'Decoding, Sampling & Determinism',
          glyph: '🎲',
          picture: 'A dial from "always the safest word" to "surprise me".',
          difficulty: 'medium', source: 'ai-fundamentals', tags: ['fundamental'],
          hooks: ['**Temperature 0 is not deterministic in production** — batching, hardware and floating-point non-associativity still introduce variation. Say this; it shows you have shipped something.'],
          core: 'The model outputs a probability distribution over the vocabulary; temperature, top-k and top-p reshape it before sampling. Lower settings give consistency, higher give diversity — and structured output tasks almost always want low.',
          signals: ['"how do you make output consistent"', 'structured/JSON output', 'evaluation reproducibility'],
          pitfalls: ['Promising deterministic output in a contract or test suite.'],
          practice: ['Explain how you would test a non-deterministic endpoint in CI.']
        },
        {
          label: 'Context Window & Context Engineering',
          glyph: '📜',
          picture: 'A desk with limited surface: everything you put on it competes for space and attention.',
          difficulty: 'medium', source: 'ai-fundamentals', tags: ['must-know', 'high-frequency'],
          hooks: [
            '**Lost in the middle** — models attend best to the start and end of the context. Put instructions first and the critical evidence last.',
            '**A bigger window is not a free upgrade** — it costs latency, money, and often accuracy through dilution. Curating context beats stuffing it.'
          ],
          core: 'Context engineering is the discipline of deciding what the model sees: instructions, retrieved evidence, tool results, history, and their order and compression. It is where most real quality gains come from, well before fine-tuning.',
          signals: ['long documents', 'multi-turn agents', '"quality got worse as we added more data"'],
          pitfalls: ['Letting conversation history grow unbounded until cost and confusion both explode.'],
          practice: ['Design a context budget for an agent: fixed instructions, rolling history, retrieved evidence.']
        },
        {
          label: 'Prompting vs Fine-tuning vs RAG',
          glyph: '🎛️',
          picture: 'Three knobs: tell it, teach it, or hand it the book.',
          difficulty: 'medium', source: 'ai-fundamentals', tags: ['must-know', 'high-frequency'],
          hooks: [
            '**Knowledge problem ⇒ RAG. Behaviour/format problem ⇒ fine-tune. Everything else ⇒ prompt first.** That triage line answers the question cleanly.',
            '**Fine-tuning does not reliably add facts** — it shapes style, format and task behaviour. Facts belong in retrieval where they can be updated and cited.'
          ],
          core: 'Order of escalation: prompt engineering (cheapest, fastest to iterate), retrieval (fresh, citable, updatable knowledge), then fine-tuning (durable behaviour change, expensive to maintain, needs a dataset and an eval set).',
          signals: ['"should we fine-tune?" — a very common trap question'],
          pitfalls: ['Reaching for fine-tuning before there is an evaluation set to prove it helped.'],
          practice: ['Give a one-minute answer to "should we fine-tune for our domain?" with the decision criteria.']
        }
      ]
    },

    {
      id: 'retrieval',
      label: 'Room 2 · Retrieval & RAG',
      glyph: '📚',
      picture: 'A librarian who fetches three relevant pages before you are allowed to answer.',
      acronym: 'Chunk · Embed · Search · Rerank · Cite',
      story: 'Documents are chunked, embedded, indexed, searched two ways, reranked, and only then handed to the model — with citations attached.',
      technique: 'story-linking',
      topics: [
        {
          label: 'RAG Architecture End-to-End',
          glyph: '🔄',
          picture: 'Two loops: one offline that builds the library, one online that fetches from it.',
          difficulty: 'medium', source: 'ai-engineering', tags: ['must-know', 'high-frequency'],
          hooks: ['**Two pipelines, not one** — an offline ingestion pipeline (load, chunk, embed, index) and an online query pipeline (embed query, retrieve, rerank, generate). Candidates who only describe the online half get marked down.'],
          core: 'RAG grounds generation in retrieved evidence, giving freshness, citability and domain knowledge without retraining. Quality is dominated by retrieval quality — if the right chunk is not retrieved, no amount of prompting saves the answer.',
          signals: ['"chatbot over our docs"', '"reduce hallucination"', 'any knowledge-grounded assistant'],
          pitfalls: ['Debugging generation when the actual failure is retrieval — always measure retrieval recall separately.'],
          practice: ['Draw both pipelines and mark where you would measure quality in each.']
        },
        {
          label: 'Chunking Strategy',
          glyph: '✂️',
          picture: 'Cutting a book into pages that each still make sense alone.',
          difficulty: 'medium', source: 'ai-engineering', tags: ['underrated', 'must-know'],
          hooks: ['**Chunk on semantic boundaries, not character counts.** Headings, paragraphs, function definitions. A chunk split mid-sentence retrieves badly and reads worse.', '**Overlap prevents boundary loss**, and attaching parent-document context to each chunk fixes most "the answer was split in two" failures.'],
          core: 'Chunk size trades retrieval precision (small chunks match specifically) against context sufficiency (large chunks contain the full answer). Small-to-big retrieval — match on small chunks, return the surrounding parent — usually beats either extreme.',
          signals: ['poor retrieval quality', 'long structured documents', 'code or tabular sources'],
          pitfalls: ['One fixed chunk size across wildly different document types.'],
          practice: ['Design chunking for a mix of API docs, PDFs with tables, and chat transcripts.']
        },
        {
          label: 'Vector Search & Hybrid Retrieval',
          glyph: '🧭',
          picture: 'Two search dogs: one follows meaning, one follows the exact scent of the word.',
          difficulty: 'medium', source: 'ai-engineering', tags: ['must-know'],
          hooks: [
            '**Hybrid beats pure vector almost every time** — semantic search misses exact identifiers (error codes, SKUs, names) that keyword search nails. Fuse the rankings.',
            '**ANN is approximate on purpose** — HNSW and IVF trade a little recall for enormous speed. Know that recall is a tunable knob, not a guarantee.'
          ],
          core: 'Dense retrieval matches meaning through embedding proximity; sparse/BM25 matches literal terms. Reciprocal rank fusion combines them cheaply. A cross-encoder reranker over the top ~50 then buys a big precision win at modest latency.',
          signals: ['"search over our data"', 'retrieval quality complaints', 'vector DB choice questions'],
          pitfalls: ['Choosing a dedicated vector database when pgvector or an existing search cluster would do — justify the extra system.'],
          practice: ['Explain when you would add a reranker and what latency it costs.']
        },
        {
          label: 'Grounding, Citations & Hallucination',
          glyph: '🔖',
          picture: 'Every claim carrying a footnote you can actually click.',
          difficulty: 'hard', source: 'ai-engineering', tags: ['must-know', 'high-frequency'],
          hooks: [
            '**Hallucination is not a bug to be patched, it is a property to be bounded** — you bound it with grounding, citation requirements, abstention paths, and verification.',
            '**"I do not know" must be a rewarded output.** If the system has no path to abstain, it will always invent something.'
          ],
          core: 'Grounding means every claim traces to retrieved evidence. Practical controls: require citations per claim, verify quoted spans exist in sources, score answer-vs-evidence entailment, and route low-confidence cases to abstention or escalation.',
          signals: ['"how do you stop it making things up"', 'regulated or high-stakes domains'],
          pitfalls: ['Measuring hallucination only by eyeballing outputs, with no entailment metric or golden set.'],
          practice: ['Describe three concrete mechanisms that reduce hallucination and how you would measure each.']
        }
      ]
    },

    {
      id: 'agents',
      label: 'Room 3 · Agents & Tools',
      glyph: '🛠️',
      picture: 'A worker with a toolbelt and a loop: think, pick a tool, use it, look at the result, repeat.',
      acronym: 'Think · Act · Observe',
      story: 'The model reasons, calls a tool, reads the result, and loops — until it is done, stuck, or you stop it.',
      technique: 'dual-coding',
      topics: [
        {
          label: 'The Agent Loop & Tool Calling',
          glyph: '🔁',
          picture: 'A hamster wheel with a brake: think, act, observe — and a hard stop after N turns.',
          difficulty: 'medium', source: 'ai-engineering', tags: ['must-know', 'high-frequency'],
          hooks: [
            '**Reason → act → observe, repeated.** An agent is a while-loop around a model with tools. Everything else is engineering around that loop.',
            '**Always bound the loop** — max iterations, wall-clock timeout, and a cost ceiling. Unbounded agents are the production incident everyone eventually has.'
          ],
          core: 'Tool calling turns the model into a controller: it emits a structured call, your runtime executes it deterministically, and the result re-enters the context. Reliability comes from tight tool schemas, validated arguments, and clear failure messages the model can actually recover from.',
          signals: ['"build an agent that..."', 'workflow automation', 'anything with external actions'],
          pitfalls: ['Overloaded tools with vague descriptions — tool ambiguity is the top cause of wrong tool selection.', 'Returning raw stack traces to the model instead of actionable error text.'],
          practice: ['Design the tool schema for an on-call agent and state the guardrails on each destructive action.']
        },
        {
          label: 'Workflows vs Agents',
          glyph: '🗺️',
          picture: 'A railway with fixed stations, next to an off-road vehicle that picks its own route.',
          difficulty: 'medium', source: 'ai-engineering', tags: ['senior-signal', 'must-know'],
          hooks: ['**If you can draw the flowchart, build the flowchart.** Deterministic workflows are cheaper, faster, testable and debuggable. Reach for agentic autonomy only when the path genuinely cannot be known in advance.'],
          core: 'Prompt chaining, routing and parallelisation are predictable orchestration patterns. True agents choose their own steps, which buys flexibility and costs predictability, latency, and evaluation difficulty. The senior answer starts with the least autonomy that solves the problem.',
          signals: ['"should this be an agent?"', 'cost and latency concerns', 'reliability requirements'],
          pitfalls: ['Building a multi-agent system where a three-step chain would have been better and 10x cheaper.'],
          practice: ['Take an agentic design and rewrite it as a deterministic workflow; name what is lost.']
        },
        {
          label: 'Memory & State',
          glyph: '🧠',
          picture: 'A notebook the worker carries: a scratch page for today, a filed section for what matters.',
          difficulty: 'hard', source: 'ai-engineering', tags: ['senior-signal'],
          hooks: ['**Short-term memory is context; long-term memory is retrieval.** They are different systems with different failure modes — do not conflate them in your answer.'],
          core: 'Working state lives in the context window and must be compacted (summarise, prune, offload to files) as it grows. Durable memory is a store with its own write policy, retrieval path and staleness problem — including deciding what is worth remembering at all.',
          signals: ['multi-session assistants', 'personalisation', 'long-running agents'],
          pitfalls: ['Writing everything to long-term memory and poisoning future retrieval with noise.'],
          practice: ['Design memory for an assistant used daily for a year: what is stored, retrieved, forgotten.']
        },
        {
          label: 'MCP & Tool Interoperability',
          glyph: '🔌',
          picture: 'A universal socket so any tool plugs into any model without a custom adapter.',
          difficulty: 'medium', source: 'ai-engineering', tags: ['technology'],
          hooks: ['**MCP standardises the model-to-tool boundary** — servers expose tools/resources, clients (the model host) consume them. It turns an N×M integration problem into N+M.'],
          core: 'A protocol layer for tool exposure means capabilities become composable and independently versioned instead of hard-coded per application. The engineering concerns become discovery, permissioning, versioning and trust of tool output.',
          signals: ['tool ecosystems', 'plugin architectures', 'agent platform design'],
          pitfalls: ['Trusting tool output as instructions — tool results are untrusted data, and prompt injection arrives through them.'],
          practice: ['Explain the security model: which inputs are trusted, and where injection can enter.']
        },
        {
          label: 'Multi-Agent Systems',
          glyph: '👥',
          picture: 'A small team with one lead — not a committee where everyone talks at once.',
          difficulty: 'hard', source: 'ai-engineering', tags: ['senior-signal'],
          hooks: ['**Split agents for context isolation and parallelism, not for role-play.** "Researcher, writer, critic" personas rarely beat one well-prompted model; separate context windows and parallel search genuinely do.'],
          core: 'Orchestrator-worker patterns let subagents explore in parallel with independent context budgets, then hand condensed findings back. The costs are token multiplication, coordination failure, and much harder debugging and evaluation.',
          signals: ['research/deep-search products', 'large parallelisable tasks'],
          pitfalls: ['Agents handing each other summaries until the original requirement has quietly been lost.'],
          practice: ['Justify a multi-agent design purely on parallelism and context isolation, with no persona hand-waving.']
        }
      ]
    },

    {
      id: 'evals',
      label: 'Room 4 · Evaluation',
      glyph: '📊',
      picture: 'A quality gate on the production line, with a scoreboard nobody can argue with.',
      acronym: 'Golden set · Metric · Judge · Regress',
      story: 'You build a golden set, pick a metric per failure mode, use a judge where no metric exists, and gate every change on regression.',
      technique: 'feynman',
      topics: [
        {
          label: 'Why Evals Are The Whole Game',
          glyph: '🥇',
          picture: 'A gym scale: without it, everyone believes their diet is working.',
          difficulty: 'medium', source: 'ai-engineering', tags: ['must-know', 'senior-signal', 'high-frequency'],
          hooks: [
            '**"How do you know it got better?" is the question that separates candidates.** Prompt tweaks without an eval set are vibes, and vibes regress silently.',
            '**Start with 20 hand-labelled examples.** Perfect eval infrastructure never gets built; twenty real failures examined by hand always pay off.'
          ],
          core: 'Evaluation converts subjective quality into a number you can regress against. It also forces you to define what "good" means, which is usually where the real product ambiguity lives.',
          signals: ['Every AI engineering interview, guaranteed'],
          pitfalls: ['Only measuring end-to-end quality — you also need component-level metrics (retrieval recall, tool-choice accuracy) to know *where* it broke.'],
          practice: ['Describe the eval suite you would build in week one for a doc assistant.']
        },
        {
          label: 'Offline Evals & Golden Sets',
          glyph: '🗂️',
          picture: 'A locked drawer of exam papers with the answers already agreed.',
          difficulty: 'medium', source: 'ai-engineering', tags: ['must-know'],
          hooks: ['**Curate from real failures, not imagination.** Every production incident becomes a permanent test case. That is how the suite gets sharp over time.'],
          core: 'A golden set is versioned inputs with expected outputs or acceptance criteria, run on every change. Retrieval is measured with recall@k and MRR; generation with task-specific checks, exact match where possible, and judges where not.',
          signals: ['"how do you test this"', 'CI for AI systems', 'regression prevention'],
          pitfalls: ['A golden set that never grows, so it stops representing production within a month.'],
          practice: ['Define pass criteria for a summarisation task that are not "looks good".']
        },
        {
          label: 'LLM-as-Judge',
          glyph: '⚖️',
          picture: 'A second model marking the first one\'s homework, with a rubric taped to the desk.',
          difficulty: 'hard', source: 'ai-engineering', tags: ['senior-signal'],
          hooks: ['**A judge needs a rubric and its own validation** — measure judge-vs-human agreement before you trust a single score it produces.', '**Known biases: position, verbosity, self-preference.** Randomise order, control length, avoid judging with the same model family where you can.'],
          core: 'Judges scale subjective evaluation where no programmatic metric exists. They are themselves a model with error, so they need calibration against human labels and periodic re-validation.',
          signals: ['subjective quality at scale', 'pairwise comparison of variants'],
          pitfalls: ['Reporting judge scores as ground truth with no human agreement number attached.'],
          practice: ['Design a judge rubric plus its validation plan for answer helpfulness.']
        },
        {
          label: 'Online Evaluation & Guardrails',
          glyph: '🛡️',
          picture: 'A bouncer at the entrance and a supervisor watching the floor.',
          difficulty: 'hard', source: 'ai-engineering', tags: ['senior-signal'],
          hooks: ['**Input guardrails catch injection and abuse; output guardrails catch PII, unsafe content and malformed structure.** Both, plus a human path for the tail.'],
          core: 'Online you rely on implicit signals (thumbs, edits, retries, escalation rate), shadow deployments and canaries. Guardrails are deterministic checks around a probabilistic core — schema validation, allowlists, and blocking policies that never depend on the model behaving.',
          signals: ['production rollout', 'safety questions', '"what if it says something wrong"'],
          pitfalls: ['Relying on the model to police itself with no deterministic layer.'],
          practice: ['List the guardrails for an agent that can send customer emails.']
        }
      ]
    },

    {
      id: 'production',
      label: 'Room 5 · Production AI',
      glyph: '🚀',
      picture: 'The 3am pager: latency budget, cost per request, and a trace that tells you what the model actually saw.',
      acronym: 'Latency · Cost · Trace · Fallback',
      story: 'You stream the first token fast, cache what repeats, trace every step, and always have a fallback when the model is down or wrong.',
      technique: 'isolation-effect',
      topics: [
        {
          label: 'Latency, Streaming & TTFT',
          glyph: '⏱️',
          picture: 'A waiter who brings bread immediately so the wait for the main course feels short.',
          difficulty: 'medium', source: 'ai-engineering', tags: ['must-know'],
          hooks: ['**Time-to-first-token is the metric users feel**, not total generation time. Streaming changes perceived latency more than any optimisation of the model itself.', '**Generation is sequential** — output length drives latency almost linearly. Shortening the answer is a latency fix.'],
          core: 'Prefill (processing the prompt) is parallel and compute-bound; decode is sequential and memory-bandwidth-bound. Long contexts hurt prefill; long outputs hurt decode. Optimise the one that dominates your workload.',
          signals: ['"it feels slow"', 'real-time UX', 'agent step latency'],
          pitfalls: ['Optimising the model when the actual cost is five sequential tool calls that could run in parallel.'],
          practice: ['Build a latency budget for an agent turn: retrieval, model, tools, and the parts that can overlap.']
        },
        {
          label: 'Cost Control & Caching',
          glyph: '💰',
          picture: 'A meter that ticks on every token, and a shortcut that skips the meter entirely.',
          difficulty: 'medium', source: 'ai-engineering', tags: ['must-know'],
          hooks: ['**Prompt caching on a stable prefix is the biggest single lever** — put fixed instructions first and variable content last so the prefix stays cacheable.', '**Route by difficulty**: a small model for the 80% of easy traffic, escalate the rest. Cheaper and usually faster.'],
          core: 'Cost scales with tokens in × price plus tokens out × (higher) price, multiplied by every agent step. Controls: caching, model routing, output length limits, batching offline work, and pruning context aggressively.',
          signals: ['"this is too expensive to launch"', 'scaling from prototype to production'],
          pitfalls: ['Putting a timestamp at the top of every prompt and destroying all prefix cache hits.'],
          practice: ['Take an agent at $0.40/session and list four changes to get it under $0.10.']
        },
        {
          label: 'Observability & Tracing',
          glyph: '🔬',
          picture: 'A flight recorder capturing every prompt, tool call and token on the way down.',
          difficulty: 'hard', source: 'ai-engineering', tags: ['senior-signal', 'underrated'],
          hooks: ['**Trace the whole span tree: prompt, retrieved chunks, tool calls, tokens, cost, latency, outcome.** Without the exact context, an AI bug is not reproducible and therefore not fixable.'],
          core: 'AI observability extends distributed tracing with the model-specific payloads. OpenTelemetry spans per step, plus captured inputs/outputs, is what lets you answer "why did it do that?" days later — and feeds your golden set.',
          signals: ['debugging production AI', '"a user says it gave a wrong answer"'],
          pitfalls: ['Logging only the final answer, making every incident unreproducible.', 'Capturing prompts containing PII with no redaction policy.'],
          practice: ['Design the span tree for one agent turn and name the attributes on each span.']
        },
        {
          label: 'Failure Modes & Fallbacks',
          glyph: '⚠️',
          trap: true,
          picture: 'A red-flagged list of the ways AI systems fail that ordinary services never do.',
          difficulty: 'hard', source: 'ai-engineering', tags: ['trap', 'senior-signal'],
          hooks: ['**The AI-specific failure list** — prompt injection through retrieved or tool content; silent quality regression on a provider model update; context overflow truncating the instructions; infinite tool loops; cascading cost blowups; PII leaking into logs or into the model.'],
          core: 'Deterministic systems fail loudly; AI systems fail plausibly. That is what makes fallbacks, guardrails and continuous evaluation non-optional rather than nice-to-have.',
          signals: ['Any production-readiness discussion'],
          pitfalls: ['Having no fallback when the model provider has an outage or rate-limits you.'],
          practice: ['For each failure in the hook, name the detection mechanism and the fallback.']
        }
      ]
    }
  ]
};
