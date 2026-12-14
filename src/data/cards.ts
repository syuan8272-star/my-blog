// Cards live in plain-text packs (src/data/packs/<topic>.txt).
//   @topic science      -> topic for the lines below (must be a TOPICS key)
//   @sub Planets        -> small label shown above the card
//   @fwd Q => A         -> template: each "a | b" line also makes a card (b is {1}, a is {0})
//   @rev Q => A         -> second template, for the opposite direction
//   @plain              -> clear templates; lines are literal "front | back"
//   @quiz               -> "prompt | correct | wrong | wrong | why" (hand-written options; \n = line break)
//   @judge              -> "prompt | claim | right or off | why" (claim is a plausible idea that may be true or false)
export const TOPICS = {
  science: { name: 'Science & Earth', icon: '🔬', color: '#10B981', blurb: 'Physics, chemistry, biology, space, weather, oceans' },
  tech: { name: 'Tech & AI', icon: '💻', color: '#3B82F6', blurb: 'How tech works, AI literacy, staying safe online' },
  mind: { name: 'Mind & People', icon: '🧠', color: '#EC4899', blurb: 'Psychology, biases, emotions, social dynamics' },
  thinking: { name: 'Thinking & Philosophy', icon: '🧭', color: '#8B5CF6', blurb: 'Philosophy, mental models, critical thinking, data' },
  health: { name: 'Health & Energy', icon: '🏃', color: '#EF4444', blurb: 'Sleep, nutrition, exercise, feeling well' },
  money: { name: 'Money & Economics', icon: '💰', color: '#84CC16', blurb: 'Saving, investing, prices, incentives' },
  work: { name: 'Work & Communication', icon: '⚡', color: '#F97316', blurb: 'Habits, projects, writing, presenting, negotiating' },
  history: { name: 'History', icon: '🏛️', color: '#F59E0B', blurb: 'People, places and turning points' },
} as const;
export type Topic = keyof typeof TOPICS;

export type Extra = { opts?: string[]; claim?: string; ok?: boolean; t?: string; more?: string; before?: string; after?: string; best?: number; go?: { c: string; r: string }[]; lines?: string[]; ex?: string };
export type Card = { id: string; topic: Topic; sub: string; front: string; back: string; x?: Extra };

import { lessons } from './lessons';

const files = import.meta.glob('./packs/*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const fill = (t: string, a: string, b: string) => t.replaceAll('{0}', a).replaceAll('{1}', b);

// stable id from the question, so saved/seen state survives pack edits
const hash = (s: string) => { let h = 5381; for (const c of s) h = (h * 33) ^ c.charCodeAt(0); return (h >>> 0).toString(36); };

function parse(): Card[] {
  const out: Card[] = [];
  const seen = new Set<string>();
  const ids = new Set<string>();
  for (const [file, text] of Object.entries(files)) {
    let topic = '' as Topic, sub = '', fwd = '', rev = '', mode = '';
    text.split('\n').forEach((raw, n) => {
      const line = raw.trim();
      if (!line || line.startsWith('#')) return;
      if (line.startsWith('@')) {
        const [cmd, ...r] = line.split(/\s+/);
        const rest = r.join(' ');
        if (cmd === '@topic') topic = rest as Topic;
        else if (cmd === '@sub') sub = rest;
        else if (cmd === '@fwd') fwd = rest;
        else if (cmd === '@rev') rev = rest;
        else if (cmd === '@plain') fwd = rev = mode = '';
        else if (cmd === '@quiz' || cmd === '@judge') { fwd = rev = ''; mode = cmd; }
        return;
      }
      if (mode) {
        const f = line.split(' | ').map((s) => s.trim().replaceAll('\\n', '\n'));
        if (!TOPICS[topic]) throw new Error(`${file}:${n + 1} unknown topic "${topic}"`);
        let x: Extra, back: string;
        if (mode === '@quiz') {
          if (f.length < 5 || f.some((v) => !v)) throw new Error(`${file}:${n + 1} @quiz needs "prompt | correct | wrong | wrong | why"`);
          back = f[f.length - 1]; x = { opts: f.slice(1, -1) };
        } else {
          if (f.length !== 4 || !['right', 'off'].includes(f[2])) throw new Error(`${file}:${n + 1} @judge needs "prompt | claim | right or off | why"`);
          back = f[3]; x = { claim: f[1], ok: f[2] === 'right' };
        }
        if (seen.has(f[0])) return;
        seen.add(f[0]);
        let id = hash(f[0]);
        while (ids.has(id)) id += 'x';
        ids.add(id);
        out.push({ id, topic, sub, front: f[0], back, x });
        return;
      }
      const [a, b] = line.split(' | ').map((s) => s?.trim());
      const pairs: [string, string][] = [];
      if (fwd || rev) {
        // reject the whole line rather than emit a card with no answer
        if (!a || !b) throw new Error(`${file}:${n + 1} needs "a | b"`);
        for (const t of [fwd, rev]) if (t) pairs.push(t.split(' => ').map((s) => fill(s, a, b)) as [string, string]);
      } else pairs.push([a, b]);
      for (const [front, back] of pairs) {
        if (!TOPICS[topic]) throw new Error(`${file}:${n + 1} unknown topic "${topic}"`);
        if (!front || !back) throw new Error(`${file}:${n + 1} card has no answer: ${line}`);
        if (seen.has(front)) continue; // drop duplicate questions
        seen.add(front);
        let id = hash(front);
        while (ids.has(id)) id += 'x';
        ids.add(id);
        out.push({ id, topic, sub, front, back });
      }
    });
  }
  return out;
}

export const allCards = [...parse(), ...lessons.map((l) => ({ ...l, id: hash(l.front) }))];
