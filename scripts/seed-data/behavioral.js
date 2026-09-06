'use strict';
/**
 * Behavioral map.
 * Organised by the SIGNAL a story proves, not by the project it came from -
 * because interviewers ask for signals ("tell me about a conflict") and you need
 * to retrieve by that key under pressure.
 *
 * Story ids (BI###/STR###/WEAK###) point at the existing pages in
 * ~/Documents/DRIVE/udaypb-knowledge-brain/wiki/behavioral-interviews/ so the two
 * systems stay linked rather than duplicated.
 */
module.exports = {
  tab: 'behavioral',
  prefix: 'BEH',
  root: {
    label: 'Behavioral',
    subtitle: 'Retrieve by signal, not by project.',
    glyph: '🎭',
    picture: 'A casting board: each slot is a signal, and you already know which story walks on stage.',
    acronym: 'OOCFA — Open, Ownership, Conflict, Failure, Ambiguity',
    body: [
      '## Memory Hooks',
      '',
      '- **The casting board** — five slots you must be able to fill in under two seconds: the **O**pening pitch, **O**wnership, **C**onflict, **F**ailure, **A**mbiguity. Every behavioral question is a request to cast one of these.',
      '- **One story, many signals** — the same incident can prove ownership, conflict *and* judgement depending on which 30 seconds you emphasise. Do not memorise 40 stories; memorise 8 and know their facets.',
      '- **Numbers are the memory anchor** — "cut p99 from 1.8s to 300ms", "$30M experiment". A story without a number sounds invented, and a number is far easier to recall than a paragraph.',
      '',
      '## Core Idea',
      '',
      'Behavioral rounds are a retrieval test under social pressure. The failure mode is not having no stories — it is having 40 and freezing while you pick. This map exists so retrieval is keyed on the interviewer\'s question, not on your CV.',
      '',
      '## Linked Story Bank',
      '',
      'Full STAR write-ups live in the knowledge brain at `udaypb-knowledge-brain/wiki/behavioral-interviews/`. The ids referenced here (BI###, STR###, WEAK###) are those pages.',
      ''
    ].join('\n')
  },

  branches: [
    {
      id: 'opening',
      label: 'Room 1 · Opening & Framing',
      glyph: '🎬',
      picture: 'The first ninety seconds: the frame everything else hangs on.',
      acronym: 'Now · Then · Why you',
      story: 'You say where you are now, the arc that got you here, and why this role is the obvious next step.',
      technique: 'story-linking',
      topics: [
        {
          label: '"Tell Me About Yourself"',
          glyph: '🪧',
          picture: 'A movie trailer: three beats, ninety seconds, and they want to see the film.',
          difficulty: 'medium', source: 'BI002', tags: ['opening', 'must-know', 'high-frequency'],
          hooks: [
            '**Now → Then → Why here.** Current scope in one line, the two or three moves that built the skill set, then an explicit bridge to this specific role. Ninety seconds, not five minutes.',
            '**End on a hook you want them to pull.** Finish with the one project you most want to be asked about, and they will ask about it.'
          ],
          core: 'This answer sets the frame for the entire loop. A rambling chronological CV read forfeits the one moment where you fully control the narrative.',
          signals: ['Opens virtually every interview, recruiter through to hiring manager'],
          pitfalls: ['Chronological from university.', 'No connection to the role in front of you.'],
          practice: ['Record it. If it runs past 100 seconds, cut a job.']
        },
        {
          label: 'Story Bank & Ranking',
          glyph: '🗃️',
          picture: 'A card index with the eight strongest cards sitting on top, already sorted.',
          difficulty: 'medium', source: 'BI001 / BI039', tags: ['meta', 'must-know'],
          hooks: ['**Eight stories, each tagged with three signals.** Any question maps to one of the eight. Rehearse the mapping, not the paragraphs.', '**Rank by company fit before each loop** — the same bank reorders for Apple versus a startup.'],
          core: 'A tagged, ranked bank converts an open-ended memory search into a lookup. That is the difference between a two-second pause and a ten-second one.',
          signals: ['Preparation, not a question in itself'],
          pitfalls: ['Preparing 40 stories and being able to retrieve none of them fast.'],
          practice: ['Cold-start drill: name your story for ownership, conflict and failure in under five seconds each.']
        },
        {
          label: 'STAR Under Pressure',
          glyph: '⭐',
          picture: 'Four coloured blocks stacked in the same order every time.',
          difficulty: 'easy', source: 'framework', tags: ['framework', 'must-know'],
          hooks: [
            '**Time budget: S 15s, T 15s, A 90s, R 30s.** Most people burn three minutes on setup and never reach the result. The Action is where the signal is.',
            '**"I" not "we" in the Action.** The team shipped it; the interviewer is hiring you. Be explicit about your specific decisions.'
          ],
          core: 'STAR is a retrieval scaffold as much as a narrative one — the fixed slots stop you improvising structure while also recalling content.',
          signals: ['Every behavioral answer'],
          pitfalls: ['No quantified Result.', 'Drifting into architecture description instead of your decisions.'],
          practice: ['Time three stories against the budget above; cut the Situation ruthlessly.']
        }
      ]
    },
    {
      id: 'ownership',
      label: 'Room 2 · Ownership & Impact',
      glyph: '🏋️',
      picture: 'Someone carrying a thing nobody assigned them, all the way to the finish.',
      acronym: 'Saw it · Owned it · Measured it',
      story: 'You noticed something broken or missing, took it without being asked, and can state the number that changed.',
      technique: 'generation-effect',
      topics: [
        {
          label: 'Going Beyond Scope',
          glyph: '🚀',
          picture: 'A gap in the floor nobody else stepped over — you filled it in.',
          difficulty: 'medium', source: 'BI022 / BI030 / BI038', tags: ['ownership', 'high-frequency'],
          hooks: ['**Unassigned + shipped + measured.** All three or it is not an ownership story: nobody asked, you delivered it, and you know the number.'],
          core: 'Ownership questions probe whether you optimise your assigned ticket or the actual outcome. The strongest version shows you also handled the organisational friction of doing unrequested work.',
          signals: ['"tell me about something you did that wasn\'t your job"', '"most impactful project"', '"took initiative"'],
          pitfalls: ['A story where you did extra work that never shipped or never mattered.'],
          practice: ['Pick your strongest: state the trigger, your decision, and the metric in three sentences.']
        },
        {
          label: 'Scale & Technical Depth',
          glyph: '📈',
          picture: 'A graph that goes up and to the right, with your fingerprints on the inflection.',
          difficulty: 'hard', source: 'BI014 / BI029 / BI032', tags: ['depth', 'senior-signal'],
          hooks: ['**Name the constraint you were fighting.** Throughput? Latency? Cost? Correctness? A scale story with no named constraint reads as vague.'],
          core: 'Senior loops want evidence you have operated something real and hit real limits. The interesting part is always the trade-off you accepted, not the technology you used.',
          signals: ['"most technically challenging project"', '"how did you scale X"'],
          pitfalls: ['Describing the system without your specific contribution and decisions.'],
          practice: ['State the constraint, the two options you weighed, and why you chose one.']
        },
        {
          label: 'Business Impact & Prioritisation',
          glyph: '💵',
          picture: 'A dial labelled "revenue" that visibly moved.',
          difficulty: 'medium', source: 'BI012 / BI005 / STR004', tags: ['impact'],
          hooks: ['**Tie engineering to money or to users.** "Reduced latency 40%" is fine; "reduced latency 40%, which lifted conversion X%" is the senior version.'],
          core: 'This probes whether you can reason about why work matters, which is the difference between an executor and someone trusted to choose what to build.',
          signals: ['"how do you prioritise"', '"a time you had to make a trade-off"'],
          pitfalls: ['Only technical metrics with no line to a business outcome.'],
          practice: ['For your top three stories, add one sentence linking the technical metric to a business one.']
        }
      ]
    },
    {
      id: 'conflict',
      label: 'Room 3 · Conflict & Influence',
      glyph: '⚔️',
      picture: 'Two people who disagreed, and a decision that came out better than either started with.',
      acronym: 'Disagree · Data · Decide · Commit',
      story: 'You disagreed, you argued with evidence rather than volume, a decision was made, and you committed to it either way.',
      technique: 'elaborative-interrogation',
      topics: [
        {
          label: 'Disagreeing With a Peer or Senior',
          glyph: '🗣️',
          picture: 'A whiteboard between two people, not a table with two sides.',
          difficulty: 'hard', source: 'BI026 / BI041 / BI042', tags: ['conflict', 'high-frequency', 'must-know'],
          hooks: [
            '**Show the disagreement was real and resolved with evidence, not rank.** Interviewers are checking you can push back without being difficult.',
            '**"Disagree and commit" is the ending they want** — including the case where you lost and executed the other plan well.'
          ],
          core: 'This is the highest-frequency behavioral question at senior level because it tests judgement, communication and ego simultaneously. A story where you were right and everyone eventually agreed is the weakest version; one where you changed your own mind on evidence is often the strongest.',
          signals: ['"tell me about a disagreement"', '"convinced someone"', '"worked with a difficult person"'],
          pitfalls: ['Making the other person look incompetent.', 'A conflict with no actual resolution or outcome.'],
          practice: ['Prepare two: one you won on evidence, one where you were persuaded. Have both ready.']
        },
        {
          label: 'Cross-Team Alignment',
          glyph: '🤝',
          picture: 'Three teams with three roadmaps, and one shared document that finally made them one.',
          difficulty: 'hard', source: 'BI018 / BI028 / BI037', tags: ['influence', 'senior-signal'],
          hooks: ['**Influence without authority is the senior signal.** How did you get people who do not report to you to change their plan?'],
          core: 'Cross-team work is where senior engineering time actually goes. The mechanism matters: a written proposal, a demo, a shared metric, a migration path that made saying yes cheap.',
          signals: ['"aligned multiple teams"', '"drove a decision across orgs"'],
          pitfalls: ['Escalating to a manager as the primary mechanism.'],
          practice: ['Name the specific artefact (doc, demo, prototype) that moved the decision.']
        },
        {
          label: 'Communicating to Non-Engineers',
          glyph: '📣',
          picture: 'The same idea, translated twice: once for engineers, once for the person paying.',
          difficulty: 'medium', source: 'STR003 / WEAK001', tags: ['communication'],
          hooks: ['**Lead with the decision and the impact; keep the mechanism in your back pocket.** Technical depth offered unprompted to a non-technical audience reads as poor judgement, not expertise.'],
          core: 'Adjusting register is a leadership skill. This also pairs naturally with a self-aware weakness if dense technical communication is a known tendency of yours.',
          signals: ['"explain a technical concept to a non-technical stakeholder"'],
          pitfalls: ['Explaining the architecture when they asked about the risk to the launch date.'],
          practice: ['Explain your most complex project in four sentences with no jargon.']
        }
      ]
    },
    {
      id: 'failure',
      label: 'Room 4 · Failure & Recovery',
      glyph: '🔥',
      picture: 'A burnt kitchen, cleaned, with a written note on the wall about what changed.',
      acronym: 'Own · Fix · Prevent',
      story: 'You broke something or misjudged something, you owned it without hedging, you fixed it, and you changed the system so it cannot recur.',
      technique: 'isolation-effect',
      topics: [
        {
          label: 'A Real Failure You Owned',
          glyph: '💥',
          picture: 'A confession that ends with a changed process, not with a blamed teammate.',
          difficulty: 'hard', source: 'BI023 / BI015 / BI040', tags: ['failure', 'must-know', 'high-frequency'],
          hooks: [
            '**The failure must be genuinely yours and genuinely costly.** "I worked too hard" and "the requirements were bad" both fail the question.',
            '**Land on the systemic fix.** What did you change so this class of error cannot happen again? That is the part they are scoring.'
          ],
          core: 'This tests self-awareness and whether you learn structurally or just apologise. Blaming context, even accurately, reads as an inability to see your own contribution.',
          signals: ['"tell me about a failure"', '"a time you were wrong"', '"a project that did not go well"'],
          pitfalls: ['A disguised humblebrag.', 'A failure with no lasting change attached.'],
          practice: ['Say it out loud: mistake, cost, your fix, the systemic change. No hedging in the first sentence.']
        },
        {
          label: 'Incident Response Under Pressure',
          glyph: '🚨',
          picture: 'A pager at 3am and a calm, ordered sequence of moves.',
          difficulty: 'hard', source: 'BI003 / BI016 / BI021 / BI035', tags: ['incident', 'senior-signal'],
          hooks: ['**Mitigate first, root-cause second.** Stopping user pain before understanding the cause is the correct instinct and many candidates get this backwards in the retelling.'],
          core: 'Incident stories carry ownership, technical depth and calm under pressure in one package — which is why they are usually the highest-leverage stories in the bank.',
          signals: ['"a time you handled a crisis"', '"debugged something difficult"', '"under pressure"'],
          pitfalls: ['Jumping to the clever root cause and skipping how you stopped the bleeding.'],
          practice: ['Structure it: detection → mitigation → root cause → prevention. Four beats.']
        },
        {
          label: 'Feedback & Growth',
          glyph: '🌱',
          picture: 'A note you did not want to read, kept and acted on anyway.',
          difficulty: 'medium', source: 'WEAK004 / WEAK005 / BI007', tags: ['growth'],
          hooks: ['**Specific feedback, specific change, specific evidence it stuck.** Vague growth stories are indistinguishable from invented ones.'],
          core: 'Interviewers are checking coachability. The strongest version includes feedback that stung and a concrete behaviour change you can still point to.',
          signals: ['"hardest feedback you received"', '"biggest weakness"', '"how have you grown"'],
          pitfalls: ['A weakness that is secretly a strength.', 'No evidence the change persisted.'],
          practice: ['Name the feedback, the change, and the observable proof it held.']
        }
      ]
    },
    {
      id: 'ambiguity',
      label: 'Room 5 · Ambiguity & Judgement',
      glyph: '🌫️',
      picture: 'Fog, a decision that had to be made anyway, and the reasoning you can still defend.',
      acronym: 'Unclear · Reversible? · Decide',
      story: 'The requirements were vague, you asked whether the decision was reversible, and you moved rather than waiting for certainty.',
      technique: 'elaborative-interrogation',
      topics: [
        {
          label: 'Deciding With Incomplete Information',
          glyph: '🎯',
          picture: 'A fork in fog: you pick a path and leave a rope back to the junction.',
          difficulty: 'hard', source: 'BI028 / BI036 / BI034', tags: ['judgement', 'senior-signal', 'high-frequency'],
          hooks: [
            '**One-way vs two-way door.** Reversible decisions get made fast; irreversible ones earn the extra week of analysis. Saying this out loud is a strong seniority signal.',
            '**Say what would have changed your mind.** It proves the decision was reasoned rather than lucky.'
          ],
          core: 'Senior engineers are paid for judgement under uncertainty. Waiting for certainty is itself a decision, and usually the wrong one.',
          signals: ['"incomplete information"', '"how do you handle ambiguity"', '"a hard decision"'],
          pitfalls: ['A story where the ambiguity resolved itself and you never actually decided.'],
          practice: ['Frame one story explicitly as a two-way door and one as a one-way door.']
        },
        {
          label: 'Short-Term vs Long-Term Trade-offs',
          glyph: '⏳',
          picture: 'A shortcut taken deliberately, written down, and paid back on schedule.',
          difficulty: 'medium', source: 'BI005 / BI036', tags: ['judgement'],
          hooks: ['**Deliberate debt with a written payback plan is engineering. Undocumented shortcuts are just debt.** Say which one yours was.'],
          core: 'This probes pragmatism versus perfectionism. The best answers show a conscious choice with an explicit revisit trigger, not an accidental one rationalised later.',
          signals: ['"technical debt"', '"ship fast vs build right"', '"pressure to cut corners"'],
          pitfalls: ['Painting yourself as always choosing the pure engineering answer — that reads as impractical.'],
          practice: ['Name the debt, the payback trigger, and whether you actually paid it.']
        },
        {
          label: 'Learning Something Fast',
          glyph: '📖',
          picture: 'Dropped in a foreign city and reading the street signs by Tuesday.',
          difficulty: 'medium', source: 'BI010 / BI013 / BI011', tags: ['adaptability'],
          hooks: ['**Method, not just outcome.** How you got productive — read the code, found the owner, shipped something small first — is the transferable signal.'],
          core: 'Ramp speed is a direct predictor of value in a new role, which is exactly why it is asked. The method reveals whether you are systematic or lucky.',
          signals: ['"learned a new technology quickly"', '"thrown into something unfamiliar"'],
          pitfalls: ['Only the outcome, with no description of the approach.'],
          practice: ['Describe your ramp method in three steps you would repeat anywhere.']
        }
      ]
    },
    {
      id: 'closing',
      label: 'Room 6 · Self-Knowledge & Close',
      glyph: '🪞',
      picture: 'A mirror you have already looked into, so nothing in it surprises you on the day.',
      acronym: 'Strengths · Weakness · Questions',
      story: 'You know your two strengths with evidence, one real weakness with a plan, and the questions that show you were paying attention.',
      technique: 'active-recall',
      topics: [
        {
          label: 'Strengths With Evidence',
          glyph: '💪',
          picture: 'Two claims, each with a receipt stapled to it.',
          difficulty: 'medium', source: 'STR001-STR006 / BI006', tags: ['self-knowledge'],
          hooks: ['**Two strengths, each with a one-line proof story.** More than two dilutes; zero proof sounds like a personality quiz answer.'],
          core: 'Strength answers are only credible when instantly backed by evidence. Choose strengths that are relevant to the specific role, not universally admirable traits.',
          signals: ['"what are you best at"', '"why should we hire you"'],
          pitfalls: ['Listing five strengths with no evidence for any of them.'],
          practice: ['Pick two and attach the strongest single-sentence proof to each.']
        },
        {
          label: 'Weakness With a Plan',
          glyph: '🩹',
          picture: 'A crack you point at yourself, with the repair visibly already underway.',
          difficulty: 'hard', source: 'WEAK001-WEAK005 / BI007', tags: ['self-knowledge', 'must-know'],
          hooks: ['**Real, relevant-but-not-disqualifying, and actively being worked on.** All three conditions. A fake weakness is worse than a real one.'],
          core: 'This tests self-awareness and honesty. The mitigation is the actual answer — what mechanism do you use so this weakness does not damage your work?',
          signals: ['"biggest weakness"', 'often follows a failure question'],
          pitfalls: ['"I am a perfectionist."', 'Naming a weakness that is core to the job you are applying for.'],
          practice: ['State it, name the concrete mechanism you use to manage it, give one example of the mechanism working.']
        },
        {
          label: 'Questions You Ask Them',
          glyph: '❔',
          picture: 'The last five minutes, where the candidate quietly becomes the interviewer.',
          difficulty: 'easy', source: 'framework', tags: ['closing'],
          hooks: ['**Ask what you actually need to know to decide.** Team-specific, role-specific, and impossible to answer from the careers page.'],
          core: 'Your questions signal seniority and genuine interest, and this is the last impression left before scoring. Prepare four so you are not left with none after two get answered.',
          signals: ['End of every round'],
          pitfalls: ['"What does a typical day look like?"', 'No questions at all.'],
          practice: ['Write four: one on the team\'s hardest current problem, one on how success is measured, one on the code/decision culture, one for the specific interviewer.']
        }
      ]
    }
  ]
};
