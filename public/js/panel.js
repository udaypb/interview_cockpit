/* Right-hand detail panel: memory hooks, grading, tags, notes, cover-and-recall.
   Every control here writes straight through to the node's markdown file. */
(function (global) {
  'use strict';

  const SUGGESTED_TAGS = ['revisit', 'weak', 'must-know', 'high-frequency', 'trap', 'ask-ai', 'mock-me'];
  const HIDDEN_SECTIONS = ['Memory Hooks', 'Pitfalls', 'Practice Questions', 'My Notes', 'Review Log'];

  const state = { node: null, body: '', meta: null, recall: false, onChange: null, techniques: [] };
  let el = null;

  function init({ eyebrow, title, pic, body, onChange, techniques }) {
    el = { eyebrow, title, pic, body };
    state.onChange = onChange;
    state.techniques = techniques || [];
  }

  function techniqueById(id) {
    return state.techniques.find((t) => t.id === id) || null;
  }

  function statusMeta(status) {
    return {
      red: { label: 'Blank', hint: 'Could not explain it — restudy from scratch.', days: 1 },
      orange: { label: 'Shaky', hint: 'Needed hints — re-derive it, do not reread.', days: 3 },
      yellow: { label: 'Warm', hint: 'Right but slow, or missed an edge case.', days: 7 },
      green: { label: 'Teachable', hint: 'Could teach it cold, with no notes.', days: 1 }
    }[status] || null;
  }

  function render(payload) {
    state.node = payload.data;
    state.body = payload.body;
    state.meta = payload;
    state.recall = false;

    const d = payload.data;
    const isTopic = d.kind === 'topic';
    const tech = techniqueById(d.memory_technique);

    const eyebrowBits = [
      `<span>${MD.esc(d.id)}</span>`,
      d.kind === 'root' ? '<span>· Trunk</span>' : d.kind === 'branch' ? '<span>· Room</span>' : '<span>· Topic</span>'
    ];
    if (d.source && d.source !== 'seed') eyebrowBits.push(`<span class="pill src">${MD.esc(d.source)}</span>`);
    if (tech) eyebrowBits.push(`<span class="pill tech" title="${MD.esc(tech.what)}">${tech.glyph} ${MD.esc(tech.label)}</span>`);
    if (d.walk_order) eyebrowBits.push(`<span class="pill walk">Room ${d.walk_order}</span>`);

    el.eyebrow.innerHTML = eyebrowBits.join('');
    el.title.textContent = `${d.glyph ? d.glyph + '  ' : ''}${d.label}`;
    el.pic.textContent = d.picture || d.subtitle || '';

    const hooks = MD.section(payload.body, 'Memory Hooks');
    const pitfalls = MD.section(payload.body, 'Pitfalls');
    const notes = MD.section(payload.body, 'My Notes').replace(/^_\(empty[^)]*\)_$/i, '');
    const rest = MD.without(payload.body, HIDDEN_SECTIONS);

    const parts = [];

    if (isTopic) parts.push(graderHtml(d));

    if (hooks) {
      parts.push(`<div class="section sec-hooks">
        <h3>🪝 Memory Hooks</h3>
        <div class="hooks-card"><div class="md-body">${MD.render(hooks)}</div></div>
      </div>`);
    }

    if (payload.practiceQuestions && payload.practiceQuestions.length) {
      parts.push(practiceHtml(payload.practiceQuestions));
    }

    parts.push(`<div class="section">
      <h3>⚠️ Pitfalls<span class="hint">Edit the mistakes you want to watch for — this saves into the markdown.</span></h3>
      <textarea class="notes pitfalls" id="pitfallsBox" placeholder="- What goes wrong under pressure?">${MD.esc(pitfalls)}</textarea>
      <div class="savebar">
        <button class="mini-btn" id="savePitfalls" type="button">Save to markdown</button>
        <span class="saved" id="pitfallsSaved">Saved ✓</span>
      </div>
    </div>`);

    if (isTopic || d.kind === 'branch') {
      parts.push(`<div class="section">
        <h3>🏷️ Tags<span class="hint">Click to toggle — saves to the markdown file instantly.</span></h3>
        <div class="tagrow" id="tagRow">${tagsHtml(d.tags || [])}</div>
      </div>`);
    }

    if (payload.related && payload.related.length) {
      const chips = payload.related.map((r) => `<button class="linkchip linkchip-why" data-goto="${MD.esc(r.id)}" data-tab="${MD.esc(r.tab)}" type="button">
          <span class="linkchip-head"><span class="dot ${r.status}"></span>${r.glyph ? MD.esc(r.glyph) + ' ' : ''}${MD.esc(r.label)}</span>
          ${r.reason ? `<span class="linkchip-why-text">${MD.esc(r.reason)}</span>` : ''}
        </button>`).join('');
      parts.push(`<div class="section">
        <h3>⇄ Connected Topics<span class="hint">Drawn as dashed edges on the map while this box is selected.</span></h3>
        <div class="linkcol">${chips}</div>
      </div>`);
    }

    if (rest) parts.push(`<div class="section"><div class="md-body">${MD.render(rest)}</div></div>`);

    parts.push(`<div class="section">
      <h3>✍️ My Notes<span class="hint">Your wording beats the given wording — this saves into the markdown.</span></h3>
      <textarea class="notes" id="notesBox" placeholder="Explain it in your own words. Where did you get stuck?">${MD.esc(notes)}</textarea>
      <div class="savebar">
        <button class="mini-btn" id="saveNotes" type="button">Save to markdown</button>
        <span class="saved" id="notesSaved">Saved ✓</span>
      </div>
    </div>`);

    const log = MD.section(payload.body, 'Review Log');
    if (log) {
      parts.push(`<div class="section"><h3>📅 Review Log</h3><div class="md-body">${MD.render(log)}</div></div>`);
    }

    parts.push(`<div class="filemeta">${MD.esc(payload.file || '')}</div>`);

    el.body.innerHTML = parts.join('');
    el.body.classList.remove('recall-mode');
    el.body.scrollTop = 0;
    bind();
  }

  function graderHtml(d) {
    const current = d.status || 'unset';
    const meta = statusMeta(current);
    const buttons = ['red', 'orange', 'yellow', 'green'].map((s) => {
      const m = statusMeta(s);
      return `<button class="grade ${current === s ? 'sel' : ''}" data-s="${s}" type="button" title="${MD.esc(m.hint)}">
        <span class="swatch"></span>${MD.esc(m.label)}
      </button>`;
    }).join('');

    let sched;
    if (meta && d.next_review) {
      sched = `Marked <b>${meta.label}</b> on ${d.last_reviewed}. Next review <b>${d.next_review}</b>${d.interval_days ? ` (${d.interval_days}d interval)` : ''}. Reviewed ${d.review_count || 0}×.`;
    } else {
      sched = 'Not marked yet. Marking sets the review date automatically — red 1 day, orange 3, yellow 7, green 1 → 1.5 → 2 → 3 days.';
    }

    return `<div class="section">
      <h3>🎚️ How well do you know this?</h3>
      <div class="grader" id="grader">${buttons}</div>
      <p class="sched" id="sched">${sched}</p>
      <div style="display:flex;gap:6px">
        <button class="mini-btn" id="recallBtn" type="button">🙈 Cover &amp; Recall</button>
        <button class="mini-btn" id="clearBtn" type="button">Reset mark</button>
      </div>
    </div>`;
  }

  function tagsHtml(tags) {
    const set = new Set(tags);
    const all = [...new Set([...SUGGESTED_TAGS, ...tags])];
    return all.map((t) =>
      `<button class="tagchip ${set.has(t) ? 'on' : ''}" data-tag="${MD.esc(t)}" type="button">${MD.esc(t)}</button>`
    ).join('') + '<button class="tagchip custom" id="addTag" type="button">+ tag</button>';
  }

  function practiceHtml(questions) {
    const total = questions.length;
    const done = questions.filter((q) => q.done).length;
    let currentBucket = null;
    const rows = [];

    questions.forEach((q) => {
      if ((q.bucket || '') !== currentBucket) {
        currentBucket = q.bucket || '';
        if (currentBucket) rows.push(`<div class="practice-bucket">${MD.esc(currentBucket)}</div>`);
      }
      const label = MD.esc(q.title);
      const title = q.url
        ? `<a href="${MD.esc(q.url)}" target="_blank" rel="noopener">${label}</a>`
        : `<span>${label}</span>`;
      rows.push(`<label class="practice-row ${q.done ? 'done' : ''}">
        <input type="checkbox" data-practice-index="${q.index}" ${q.done ? 'checked' : ''}>
        <span class="practice-main">${title}</span>
      </label>`);
    });

    return `<div class="section">
      <h3>☑️ Practice Questions<span class="hint">${done}/${total} complete — checks save into this topic's markdown.</span></h3>
      <div class="practice-list">${rows.join('')}</div>
    </div>`;
  }

  function bind() {
    const grader = el.body.querySelector('#grader');
    if (grader) {
      grader.addEventListener('click', (e) => {
        const btn = e.target.closest('.grade');
        if (btn) state.onChange({ status: btn.getAttribute('data-s') });
      });
    }

    const clear = el.body.querySelector('#clearBtn');
    if (clear) clear.addEventListener('click', () => state.onChange({ status: 'unset' }));

    const recall = el.body.querySelector('#recallBtn');
    if (recall) {
      recall.addEventListener('click', () => {
        state.recall = !state.recall;
        el.body.classList.toggle('recall-mode', state.recall);
        recall.textContent = state.recall ? '👁️ Reveal' : '🙈 Cover & Recall';
        recall.classList.toggle('on', state.recall);
      });
    }

    const tagRow = el.body.querySelector('#tagRow');
    if (tagRow) {
      tagRow.addEventListener('click', (e) => {
        const add = e.target.closest('#addTag');
        if (add) {
          const value = prompt('New tag');
          if (value && value.trim()) {
            const next = [...(state.node.tags || []), value.trim().toLowerCase()];
            state.onChange({ tags: next });
          }
          return;
        }
        const chip = e.target.closest('.tagchip');
        if (!chip) return;
        const tag = chip.getAttribute('data-tag');
        const have = new Set(state.node.tags || []);
        if (have.has(tag)) have.delete(tag); else have.add(tag);
        state.onChange({ tags: [...have] });
      });
    }

    const save = el.body.querySelector('#saveNotes');
    if (save) {
      save.addEventListener('click', () => {
        const box = el.body.querySelector('#notesBox');
        state.onChange({ notes: box.value }, () => {
          const flag = el.body.querySelector('#notesSaved');
          if (flag) { flag.classList.add('show'); setTimeout(() => flag.classList.remove('show'), 1600); }
        });
      });
    }

    const savePitfalls = el.body.querySelector('#savePitfalls');
    if (savePitfalls) {
      savePitfalls.addEventListener('click', () => {
        const box = el.body.querySelector('#pitfallsBox');
        state.onChange({ pitfalls: box.value }, () => {
          const flag = el.body.querySelector('#pitfallsSaved');
          if (flag) { flag.classList.add('show'); setTimeout(() => flag.classList.remove('show'), 1600); }
        });
      });
    }

    el.body.querySelectorAll('[data-practice-index]').forEach((box) => {
      box.addEventListener('change', () => {
        state.onChange({
          practiceQuestion: {
            index: Number(box.getAttribute('data-practice-index')),
            done: box.checked
          }
        });
      });
    });
  }

  function placeholder(tab) {
    el.eyebrow.textContent = 'Mind map';
    el.title.textContent = tab ? `${tab.glyph}  ${tab.label}` : 'Pick a box';
    el.pic.textContent = tab ? tab.blurb : 'Click any box to open its memory hooks and mark how well you know it.';
    el.body.innerHTML = `<div class="legend-note">
      <b>How to work this map</b><br>
      1. Click a box to open its hooks.<br>
      2. Hit <b>Cover &amp; Recall</b> and say the mechanism out loud before reading.<br>
      3. Mark it red / orange / yellow / green — that sets your next review date automatically.<br>
      4. Write your own explanation in <b>My Notes</b>; it saves into the markdown file.<br>
      5. Check <b>Memory Queue</b> for what is due today.
    </div>`;
  }

  global.Panel = { init, render, placeholder, get current() { return state.node; } };
}(window));
