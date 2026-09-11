'use strict';
/**
 * Behavioral depth-3 expansion + cross-links.
 * Story ids referenced in `source` are pages in
 * ~/Documents/DRIVE/udaypb-knowledge-brain/wiki/behavioral-interviews/.
 */
module.exports = {
  children: {
    '"Tell Me About Yourself"': [
      {
        label: 'The 90-Second Script', glyph: '⏱️', difficulty: 'medium', source: 'BI002', tags: ['opening', 'must-know'],
        picture: 'Three index cards: where I am, how I got here, why this room.',
        hooks: ['**Three beats, ~30 seconds each.** (1) Current scope in one line. (2) The two moves that built the skill set — not every job. (3) An explicit bridge: "which is why this role is the obvious next step."',
                '**End on the hook you want pulled.** Name the project you most want to discuss; interviewers almost always take the bait.'],
        core: 'This is the only moment you fully control the narrative. A rehearsed script frees your attention for reading the room instead of composing sentences.',
        signals: ['Opens nearly every round'],
        pitfalls: ['Chronological from university.', 'Running past two minutes and losing the room before you start.'],
        practice: ['Record it three times. Cut a job each time until it lands under 100 seconds.']
      }
    ],
    'Story Bank & Ranking': [
      {
        label: 'Signal Tagging', glyph: '🏷️', difficulty: 'medium', source: 'BI001', tags: ['meta', 'must-know'],
        picture: 'Each story card with three coloured stickers on its corner.',
        hooks: ['**Tag every story with the three signals it proves, not the project it came from.** Interviewers ask by signal ("a conflict", "a failure"); your index must be keyed the same way.',
                '**Eight stories × three signals covers ~24 question shapes.** That is why eight beats forty.'],
        core: 'Retrieval speed under pressure depends on the index, not the volume. Tagging by signal makes lookup a match rather than a search.',
        signals: ['Preparation'],
        pitfalls: ['Tagging by technology instead of by signal — nobody asks "tell me about a Kafka story".'],
        practice: ['Take your eight strongest stories and write three signal tags on each.']
      }
    ],
    'STAR Under Pressure': [
      {
        label: 'The Action Beat', glyph: '🎬', difficulty: 'hard', source: 'framework', tags: ['framework', 'must-know'],
        picture: 'The part of the film where the camera stays on you, alone.',
        hooks: ['**Action gets 60% of the airtime and must be "I", not "we".** The team shipped it; they are hiring you.',
                '**Include the decision you agonised over.** Actions with a visible trade-off score far higher than a competent list of steps.'],
        core: 'The Action is the only part carrying hireable signal — Situation and Task are scaffolding, Result is proof. Most candidates invert this and spend the time on setup.',
        signals: ['Every behavioral answer'],
        pitfalls: ['Describing the system architecture instead of your decisions within it.', '"We" throughout.'],
        practice: ['Take one story and rewrite the Action in first person with one explicit trade-off.']
      },
      {
        label: 'Quantifying the Result', glyph: '📊', difficulty: 'medium', source: 'framework', tags: ['framework'],
        picture: 'A number on the wall that anyone could have checked at the time.',
        hooks: ['**Numbers are also the memory anchor.** "p99 1.8s → 300ms" is easier to recall under stress than a paragraph, and far more convincing.',
                '**No metric? Use scale, time or scope**: "unblocked 4 teams", "cut the release from 3 days to 2 hours".'],
        core: 'A quantified result converts a claim into evidence and makes the story checkable. It also anchors the technical metric to a business one, which is the senior framing.',
        signals: ['End of every STAR answer'],
        pitfalls: ['Inventing precision you cannot defend if probed.'],
        practice: ['Attach one number to each of your eight stories. Where none exists, use scale or time.']
      }
    ],
    'Scale & Technical Depth': [
      {
        label: 'Naming the Constraint', glyph: '🎯', difficulty: 'hard', source: 'BI029', tags: ['depth', 'senior-signal'],
        picture: 'Pointing at the one wall the building kept hitting.',
        hooks: ['**Open with the binding constraint: throughput, latency, cost, or correctness.** A scale story without a named constraint sounds like a tour of a system.',
                '**Then the two options you weighed and why you picked one.** That is the engineering, and it is what is being graded.'],
        core: 'Depth is demonstrated by the specificity of the trade-off, not the size of the numbers. Interviewers are testing whether you understood *why* the system was hard.',
        signals: ['"most technically challenging project"', 'deep-dive follow-ups'],
        pitfalls: ['Describing what the system does rather than what made it hard.'],
        practice: ['For your top technical story, state constraint → options → choice → cost in four sentences.']
      }
    ],
    'Disagreeing With a Peer or Senior': [
      {
        label: 'Disagree & Commit', glyph: '🤝', difficulty: 'hard', source: 'BI041', tags: ['conflict', 'must-know'],
        picture: 'Losing the vote and then rowing hardest.',
        hooks: ['**The ending they want: the decision went the other way and you executed it properly anyway.** Sulking or quiet sabotage is the failure mode being screened for.',
                '**Say what would have changed your mind** — it shows the position was reasoned, not defended.'],
        core: 'Organisations need people who can argue hard and then align fast. Demonstrating both halves in one story is worth more than being proved right.',
        signals: ['"a time you disagreed"', '"how do you handle being overruled"'],
        pitfalls: ['Only having stories where you were right and everyone came round.'],
        practice: ['Prepare the version where you lost and the outcome was still fine.']
      },
      {
        label: 'Changing Your Own Mind', glyph: '🔄', difficulty: 'hard', source: 'BI026', tags: ['conflict', 'senior-signal', 'underrated'],
        picture: 'Turning your own argument over and finding the crack yourself.',
        hooks: ['**The strongest conflict story is often the one where THEY were right.** It proves you update on evidence, which is rarer and more valuable than being persuasive.',
                '**Name the specific evidence that moved you.** "They showed me the latency histogram" beats "I came round to their view".'],
        core: 'Interviewers are calibrating ego versus evidence. A candidate who can describe being wrong precisely is signalling exactly the trait senior teams need.',
        signals: ['follow-ups to a disagreement question', '"a time you were wrong"'],
        pitfalls: ['A change of mind with no identifiable trigger — reads as capitulation, not reasoning.'],
        practice: ['Find a real one. If nothing comes to mind, that is itself worth reflecting on.']
      }
    ],
    'Cross-Team Alignment': [
      {
        label: 'The Artefact That Moved It', glyph: '📄', difficulty: 'hard', source: 'BI018', tags: ['influence', 'senior-signal'],
        picture: 'One document on the table that ended a three-week argument.',
        hooks: ['**Name the physical thing: a design doc, a prototype, a demo, a shared dashboard, a migration path.** Influence without authority runs through artefacts, not charisma.',
                '**Make saying yes cheap.** The winning move is usually removing work from the other team, not persuading them to accept it.'],
        core: 'Cross-team decisions move when someone reduces the cost of agreement. Being able to name the mechanism separates real influence stories from "I scheduled a meeting".',
        signals: ['"aligned multiple teams"', '"drove a decision without authority"'],
        pitfalls: ['Escalation to a manager as the primary mechanism.'],
        practice: ['For your best alignment story, name the artefact and what it changed.']
      }
    ],
    'A Real Failure You Owned': [
      {
        label: 'The Systemic Fix', glyph: '🔧', difficulty: 'hard', source: 'BI023', tags: ['failure', 'must-know'],
        picture: 'Not just mopping the floor — moving the pipe that keeps leaking.',
        hooks: ['**Land on what you changed so the CLASS of error cannot recur**: a test, an alert, a guardrail, a review step, a default.',
                '**"I was more careful afterwards" is not a fix.** Care does not survive contact with a deadline; systems do.'],
        core: 'The failure question tests whether you learn structurally or personally. Naming a durable mechanism is the difference between contrition and engineering.',
        signals: ['"tell me about a failure"', 'post-incident questions'],
        pitfalls: ['A fix that depends entirely on individual vigilance.'],
        practice: ['For your failure story, name the mechanism and whether it is still in place today.']
      },
      {
        label: 'Blameless Framing', glyph: '🕊️', difficulty: 'medium', source: 'BI035', tags: ['failure', 'trap'],
        trap: true,
        picture: 'Describing a crash without ever naming a villain.',
        hooks: ['**Never make a named colleague the cause.** Even when accurate, it reads as someone who will blame teammates here too.',
                '**Own your slice precisely** — "I approved the change without checking X" — then move to the system.'],
        core: 'Blameless framing is a professional norm and a screening signal simultaneously. It also produces better stories, because system causes are more interesting than people causes.',
        signals: ['failure questions', 'incident stories', 'conflict stories'],
        pitfalls: ['"The PM changed the requirements" as the explanation.'],
        practice: ['Retell one incident with zero references to anyone else\'s mistake.']
      }
    ],
    'Incident Response Under Pressure': [
      {
        label: 'Mitigate-First Structure', glyph: '🚑', difficulty: 'hard', source: 'BI016', tags: ['incident', 'senior-signal'],
        picture: 'Stopping the bleeding before diagnosing the disease.',
        hooks: ['**Four beats: detection → mitigation → root cause → prevention.** Say them in that order.',
                '**Mitigation before understanding is correct.** Rollback, failover or shed load first; the clever diagnosis comes after users stop hurting.'],
        core: 'Incident stories carry ownership, technical depth and composure in one package — usually the highest-leverage stories in the bank. The ordering is what signals real on-call experience.',
        signals: ['"handled a crisis"', '"debugged something hard"', '"worked under pressure"'],
        pitfalls: ['Leading with the clever root cause and never mentioning how the bleeding stopped.'],
        practice: ['Retell your best incident in exactly four beats, 30 seconds each.']
      }
    ],
    'Deciding With Incomplete Information': [
      {
        label: 'One-Way vs Two-Way Doors', glyph: '🚪', difficulty: 'hard', source: 'BI028', tags: ['judgement', 'must-know'],
        picture: 'A revolving door you can step back through, next to one that locks behind you.',
        hooks: ['**Reversible ⇒ decide fast and cheaply. Irreversible ⇒ earn the extra week.** Saying this framing out loud is a strong seniority signal.',
                '**Most decisions are two-way doors treated as one-way** — and that is where teams lose their speed.'],
        core: 'Classifying by reversibility allocates deliberation where it pays. It also gives you a defensible answer for why you moved quickly without full information.',
        signals: ['"how do you handle ambiguity"', '"a hard call you made"'],
        pitfalls: ['Applying one-way rigour to everything and being described as slow.'],
        practice: ['Classify your last five decisions and check whether your effort matched the door type.']
      }
    ],
    'Weakness With a Plan': [
      {
        label: 'The Mechanism Framing', glyph: '⚙️', difficulty: 'hard', source: 'WEAK005', tags: ['self-knowledge', 'must-know'],
        picture: 'A handrail bolted to the stairs you know you trip on.',
        hooks: ['**The mechanism IS the answer**: "I over-engineer early, so I now write the simplest version first and only add structure when a second use case appears."',
                '**Structure: real weakness → concrete mechanism → one example of it working.** Three parts, sixty seconds.'],
        core: 'Everyone has weaknesses; interviewers are testing whether you have systems rather than intentions. A named mechanism proves the self-awareness is operational.',
        signals: ['"biggest weakness"', 'often follows a failure question'],
        pitfalls: ['"I am a perfectionist."', 'A weakness that is core to the job you are applying for.'],
        practice: ['Write yours as weakness → mechanism → evidence, then say it in under a minute.']
      }
    ]
  },

  links: {
    '"Tell Me About Yourself"': [
      { to: 'Story Bank & Ranking', why: 'The closing hook should name a story you have actually prepared.' },
      { to: 'Strengths With Evidence', why: 'The pitch is a strengths claim; it needs the same evidence behind it.' },
      { to: 'The 90-Second Script', why: 'The exact three-beat structure and time budget for this answer.' }
    ],
    'Story Bank & Ranking': [
      { to: 'STAR Under Pressure', why: 'The bank stores content; STAR is the container you deliver it in.' },
      { to: 'Signal Tagging', why: 'Tagging by signal is what makes retrieval fast enough under pressure.' }
    ],
    'STAR Under Pressure': [
      { to: 'The Action Beat', why: 'Where the hireable signal actually lives, and where most people underspend.' },
      { to: 'Quantifying the Result', why: 'The number is both the proof and the easiest part to recall under stress.' }
    ],
    'Going Beyond Scope': [
      { to: 'Business Impact & Prioritisation', why: 'Unassigned work only counts as ownership if it mattered to someone.' },
      { to: 'Strengths With Evidence', why: 'This is usually the story that proves your ownership strength.' }
    ],
    'Scale & Technical Depth': [
      { to: 'Naming the Constraint', why: 'Depth is judged by the constraint you name, not the size of the numbers.' },
      { to: 'Incident Response Under Pressure', why: 'Incidents are where scale stories usually get their sharpest detail.' }
    ],
    'Disagreeing With a Peer or Senior': [
      { to: 'Cross-Team Alignment', why: 'Same skill at larger scope: persuasion without authority.' },
      { to: 'Disagree & Commit', why: 'The ending interviewers are listening for, including when you lost.' },
      { to: 'Changing Your Own Mind', why: 'The stronger variant — updating on evidence beats being persuasive.' }
    ],
    'Cross-Team Alignment': [
      { to: 'Communicating to Non-Engineers', why: 'Alignment usually fails on register, not on logic.' },
      { to: 'The Artefact That Moved It', why: 'Influence runs through a document or demo, not through charisma.' }
    ],
    'A Real Failure You Owned': [
      { to: 'Feedback & Growth', why: 'Both test coachability; the failure is the setup, the growth is the payoff.' },
      { to: 'The Systemic Fix', why: 'What separates engineering from an apology.' },
      { to: 'Weakness With a Plan', why: 'Interviewers often chain these two, so keep them consistent.' },
      { to: 'Blameless Framing', why: 'Naming a colleague as the cause sinks an otherwise strong story.' }
    ],
    'Incident Response Under Pressure': [
      { to: 'A Real Failure You Owned', why: 'Often the same event told for a different signal — know which one you are telling.' },
      { to: 'Mitigate-First Structure', why: 'The four-beat order that signals real on-call experience.' }
    ],
    'Deciding With Incomplete Information': [
      { to: 'Short-Term vs Long-Term Trade-offs', why: 'Both are judgement stories; this one is about speed, that one about debt.' },
      { to: 'One-Way vs Two-Way Doors', why: 'The framing that justifies how fast you moved.' }
    ],
    'Weakness With a Plan': [
      { to: 'Feedback & Growth', why: 'A weakness is far more credible when it came from real feedback.' },
      { to: 'The Mechanism Framing', why: 'The mechanism, not the confession, is the actual answer.' }
    ],
    'Strengths With Evidence': [
      { to: 'Going Beyond Scope', why: 'The ownership proof point.' },
      { to: 'Scale & Technical Depth', why: 'The technical-depth proof point.' }
    ]
  }
};
