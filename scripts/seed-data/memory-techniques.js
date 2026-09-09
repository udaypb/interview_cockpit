'use strict';
/**
 * The memory system behind the cockpit.
 *
 * Every technique here is one that shows up repeatedly in the retention research
 * and in competitive-memory practice. Each one is mapped to a concrete visual or
 * structural cue in the UI, because a technique you have to remember to use is a
 * technique you will not use.
 */

const TECHNIQUES = [
  {
    id: 'active-recall',
    label: 'Active Recall',
    glyph: '🎯',
    what: 'Retrieve from a blank page before you reread anything.',
    why: 'The act of pulling a memory out is what strengthens it. Rereading feels productive and is nearly worthless by comparison.',
    cue: 'The Cover & Recall button blanks the whole detail panel down to the question prompts. You speak or type the answer, then reveal.'
  },
  {
    id: 'spaced-repetition',
    label: 'Spaced Repetition',
    glyph: '📅',
    what: 'Review at expanding intervals, timed to just before you would forget.',
    why: 'Each successful retrieval near the edge of forgetting resets the decay curve flatter. Massed cramming decays within days.',
    cue: 'The colour you mark a topic IS its Leitner box. Red 1d, orange 3d, yellow 7d, green 1d -> 1.5d -> 2d -> 3d. Yellow stretches on repeated warm passes.'
  },
  {
    id: 'dual-coding',
    label: 'Dual Coding',
    glyph: '🖼️',
    what: 'Pair every verbal fact with a picture.',
    why: 'Verbal and visual memory are separate retrieval routes. Two routes to the same fact roughly doubles your odds of finding it under stress.',
    cue: 'Every node carries a glyph and a one-line picture phrase rendered right on the box, so you see the image before you read the words.'
  },
  {
    id: 'chunking',
    label: 'Chunking',
    glyph: '📦',
    what: 'Group items into meaningful units of about four to seven.',
    why: 'Working memory holds a handful of slots. A chunk occupies one slot no matter how much is inside it.',
    cue: 'Branches are capped at roughly seven children, each showing a count pill. If a branch outgrows that, it wants splitting.'
  },
  {
    id: 'method-of-loci',
    label: 'Memory Palace',
    glyph: '🏛️',
    what: 'Place items along a fixed route through a familiar space.',
    why: 'Spatial memory is the oldest and most durable system you have. Order comes free once the route is fixed.',
    cue: 'Each tab is a palace, each level-1 branch is a room, and rooms have a fixed walk order shown as "Room 3 of 8" in the panel.'
  },
  {
    id: 'elaborative-interrogation',
    label: 'Elaborative Interrogation',
    glyph: '❓',
    what: 'Keep asking "why is this true, and why not the alternative?"',
    why: 'Facts hooked into causal structure are retrieved by reasoning when rote recall fails - which is exactly what happens in an interview.',
    cue: 'Every topic page carries a "Why it exists" section and the panel prompts you with the alternative you rejected.'
  },
  {
    id: 'story-linking',
    label: 'Story / Link Method',
    glyph: '🔗',
    what: 'Chain items into an absurd but causal narrative.',
    why: 'Narrative gives sequence and causation, both of which are far stickier than an unordered list.',
    cue: 'Each branch has a one-sentence linking story that chains its children in walk order.'
  },
  {
    id: 'isolation-effect',
    label: 'Von Restorff (Isolation)',
    glyph: '⚠️',
    what: 'Make the exception look violently different from its neighbours.',
    why: 'The distinctive item in a homogeneous set is recalled far more often. Traps are the items you most need to be distinctive.',
    cue: 'Nodes flagged as traps render with a red hazard border and sit visually apart from their siblings.'
  },
  {
    id: 'interleaving',
    label: 'Interleaving',
    glyph: '🔀',
    what: 'Mix topics within a session instead of blocking one topic at a time.',
    why: 'Blocked practice teaches execution; interleaved practice teaches selection. Interviews test selection - "which pattern is this?"',
    cue: 'The Drill button builds a random set that deliberately pulls one topic from each different branch.'
  },
  {
    id: 'generation-effect',
    label: 'Generation Effect',
    glyph: '✍️',
    what: 'Write the explanation yourself before reading the given one.',
    why: 'Self-generated material is remembered better than identical material you were handed, even when your version is worse.',
    cue: 'The My Notes box saves straight into the markdown file, so your wording lives beside the canonical wording forever.'
  },
  {
    id: 'feynman',
    label: 'Feynman Technique',
    glyph: '🧑‍🏫',
    what: 'Explain it to a smart twelve-year-old; hunt for the sentence you cannot simplify.',
    why: 'Fluency illusion collapses the moment you have to teach. The spot where you reach for jargon is the spot you do not understand.',
    cue: 'Green (cold-teachable) is defined as "could teach this with no notes" - the bar for green is a teaching bar, not a reading bar.'
  },
  {
    id: 'desirable-difficulty',
    label: 'Desirable Difficulty',
    glyph: '⛰️',
    what: 'Deliberately make practice harder than the real thing.',
    why: 'Easy practice produces fast forgetting. Effortful retrieval produces durable memory even though it feels worse in the moment.',
    cue: 'Marking yourself yellow when you were merely slow, not wrong, keeps you honest and keeps the interval short.'
  }
];

const BY_ID = Object.fromEntries(TECHNIQUES.map((t) => [t.id, t]));

module.exports = { TECHNIQUES, BY_ID };
