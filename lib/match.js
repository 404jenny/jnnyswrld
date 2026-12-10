// Scores a question against the chatbot entries with simple word matching. No AI involved.
import { entries, fallback } from './chatbot';

const STOP = new Set('a an the is are was were be her she he his him i me my you your what whats which who how does do did can could would should to of in on at for with and or about tell any anything this that it its there has have had please'.split(' '));

// Common words count for less, so a specific topic ("RAG") beats a generic one ("experience").
const GENERIC = new Set('experience work worked build built team data app tool know now job role'.split(' '));

const stem = (w) => w.replace(/(ing|ed|es|s)$/, (m, _, i, str) => (str.length - m.length >= 3 ? '' : m));
const words = (text) =>
  text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
const norm = (text) => ' ' + words(text).map(stem).join(' ') + ' ';

const index = entries.map((e) => ({
  e,
  keys: [...new Set(e.keywords.map((k) => norm(k).trim()).filter(Boolean))],
  qs: e.questions.map((q) => norm(q).trim()),
  names: (e.names || []).map((k) => norm(k).trim()).filter(Boolean)
}));

// A named project or company outranks generic words like "explain" or "tell me about".
const nameScore = (n, names) => (names.some((k) => n.includes(` ${k} `)) ? 6 : 0);

export function answer(question) {
  const n = norm(question);
  const content = words(question).filter((w) => !STOP.has(w)).map(stem);
  let best = null;
  let bestScore = 0;
  for (const { e, keys, qs, names } of index) {
    if (qs.some((q) => ` ${q} ` === n)) return e; // exact sample question
    let score = nameScore(n, names);
    for (const k of keys) {
      if (n.includes(` ${k} `)) score += k.split(' ').length > 1 ? 3 : STOP.has(k) ? 0.5 : GENERIC.has(k) ? 1.5 : 2;
    }
    for (const q of qs) {
      const qw = new Set(q.split(' '));
      score += content.filter((w) => qw.has(w)).length * 0.5;
    }
    if (score > bestScore) { bestScore = score; best = e; }
  }
  return bestScore >= 1.5 ? best : { id: 'fallback', answer: fallback, next: ['Who is Jenny?', 'What has she built?'] };
}

// Top n entries for a question, best first. Used to pick the approved answers the AI sees.
export function rank(question, n = 3) {
  const nq = norm(question);
  const content = words(question).filter((w) => !STOP.has(w)).map(stem);
  return index
    .map(({ e, keys, qs, names }) => {
      let score = (qs.some((q) => ` ${q} ` === nq) ? 100 : 0) + nameScore(nq, names);
      for (const k of keys) if (nq.includes(` ${k} `)) score += k.split(' ').length > 1 ? 3 : STOP.has(k) ? 0.5 : GENERIC.has(k) ? 1.5 : 2;
      for (const q of qs) { const qw = new Set(q.split(' ')); score += content.filter((w) => qw.has(w)).length * 0.5; }
      return { e, score };
    })
    .filter((x) => x.score >= 1.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((x) => x.e);
}
