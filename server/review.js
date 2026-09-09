'use strict';
/**
 * Spaced-repetition ("memory queue") rules.
 *
 * The colour a topic is marked with IS its Leitner box. Marking a topic is the
 * only action needed - the next review date falls out of the colour and how many
 * consecutive times the topic has been graded.
 *
 *   red    - blank / could not explain it      -> see it tomorrow
 *   orange - shaky, needed hints               -> 3 days
 *   yellow - solid but slow, missed an edge    -> 7 days, stretching
 *   green  - could teach it cold               -> 1, 1.5, 2, then 3 days
 *
 * Teachable topics use a short four-step ramp so the material is reinforced while
 * it is still fresh. The schedule is capped at three days.
 */

const STATUSES = ['red', 'orange', 'yellow', 'green'];

const BASE_INTERVAL = { red: 1, orange: 3, yellow: 7, green: 1 };
const MAX_INTERVAL = { red: 2, orange: 7, yellow: 45 };
const TEACHABLE_INTERVALS = [1, 1.5, 2, 3];
const STRETCH = 1.6;

const STATUS_META = {
  red:    { label: 'Blank',   hint: 'Could not explain it. Restudy from scratch.', order: 0 },
  orange: { label: 'Shaky',   hint: 'Needed hints. Re-derive it, do not reread.',  order: 1 },
  yellow: { label: 'Warm',    hint: 'Solid but slow, or missed an edge case.',     order: 2 },
  green:  { label: 'Cold-teachable', hint: 'Could teach it with no notes.',        order: 3 },
  unset:  { label: 'Untouched', hint: 'Not studied yet.',                          order: -1 }
};

function today() {
  return new Date().toISOString().slice(0, 10);
}

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + Math.round(days));
  return d.toISOString().slice(0, 10);
}

function daysBetween(fromIso, toIso) {
  const a = new Date(`${fromIso}T00:00:00Z`).getTime();
  const b = new Date(`${toIso}T00:00:00Z`).getTime();
  return Math.round((b - a) / 86400000);
}

/** Interval for a grading, given how many times in a row it has been graded at
 *  yellow-or-better. */
function intervalFor(status, streak) {
  const base = BASE_INTERVAL[status];
  if (base === undefined) return null;
  if (status === 'red' || status === 'orange') return base;
  if (status === 'green') {
    return TEACHABLE_INTERVALS[Math.min(Math.max(Number(streak) || 1, 1), TEACHABLE_INTERVALS.length) - 1];
  }
  const stretched = base * Math.pow(STRETCH, Math.max(0, streak - 1));
  return Math.min(stretched, MAX_INTERVAL[status]);
}

/** Given a node's current frontmatter and a new status, return the fields to write. */
function grade(fm, status, when) {
  const date = when || today();
  const prev = fm.status;
  const wasStrong = prev === 'yellow' || prev === 'green';
  const nowStrong = status === 'yellow' || status === 'green';
  const streak = nowStrong ? (wasStrong ? (Number(fm.review_streak) || 1) + 1 : 1) : 0;
  const interval = intervalFor(status, streak || 1);

  return {
    status,
    last_reviewed: date,
    next_review: interval == null ? null : addDays(date, interval),
    review_count: (Number(fm.review_count) || 0) + 1,
    review_streak: streak,
    interval_days: interval == null ? null : interval
  };
}

/** How overdue a node is, in days. Never-reviewed nodes with a status sort urgently. */
function dueIn(fm, ref) {
  const now = ref || today();
  if (!fm.status || fm.status === 'unset') return null;
  if (!fm.next_review) return 0;
  return daysBetween(now, fm.next_review);
}

function isDue(fm, ref) {
  const d = dueIn(fm, ref);
  return d !== null && d <= 0;
}

/**
 * Build the review queue. Ordering is deliberately not just "most overdue":
 * a red topic that is one day late outranks a green topic a month late, because
 * the red one is the one that will actually sink an interview.
 */
function buildQueue(nodes, { limit = 60, ref = null } = {}) {
  const now = ref || today();
  const scored = [];
  for (const n of nodes) {
    const fm = n.data;
    if (fm.kind === 'root' || fm.kind === 'branch') continue;
    if (fm.archived === true || fm.status_note === 'deprecated') continue;
    const d = dueIn(fm, now);
    if (d === null || d > 0) continue;
    const weight = { red: 1000, orange: 400, yellow: 120, green: 40 }[fm.status] || 0;
    scored.push({
      id: fm.id,
      tab: fm.tab,
      label: fm.label,
      status: fm.status,
      overdue_days: -d,
      last_reviewed: fm.last_reviewed || null,
      next_review: fm.next_review || null,
      score: weight + (-d) * 8
    });
  }
  scored.sort((a, b) => b.score - a.score || a.label.localeCompare(b.label));
  return scored.slice(0, limit);
}

/** Coverage stats per tab, for the header pills. */
function stats(nodes) {
  const out = {};
  for (const n of nodes) {
    const fm = n.data;
    if (fm.kind === 'root' || fm.kind === 'branch') continue;
    if (fm.archived === true || fm.status_note === 'deprecated') continue;
    const tab = fm.tab;
    out[tab] = out[tab] || { total: 0, red: 0, orange: 0, yellow: 0, green: 0, unset: 0, due: 0 };
    out[tab].total++;
    const s = STATUSES.includes(fm.status) ? fm.status : 'unset';
    out[tab][s]++;
    if (isDue(fm)) out[tab].due++;
  }
  return out;
}

module.exports = {
  STATUSES, STATUS_META, BASE_INTERVAL,
  today, addDays, daysBetween, intervalFor,
  grade, dueIn, isDue, buildQueue, stats
};
