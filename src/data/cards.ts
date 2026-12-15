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

export type Extra = { opts?: string[]; claim?: string; ok?: boolean; t?: string; more?: string; before?: string; after?: string; best?: number; go?: { c: string; r: string }[]; lines?: string[]; ex?: string; img?: string; gif?: string; alt?: string };
export type Card = { id: string; topic: Topic; sub: string; front: string; back: string; x?: Extra };

import { lessons } from './lessons';

// Every card is a hand-written lesson (one renderer per x.t, see index.astro): lessons.ts plus lessons/*.jsonl
const files = import.meta.glob('./lessons/*.jsonl', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

// stable id from the question, so saved/seen state survives edits to the same card
const hash = (s: string) => { let h = 5381; for (const c of s) h = (h * 33) ^ c.charCodeAt(0); return (h >>> 0).toString(36); };

const rows: Omit<Card, 'id'>[] = [
  ...Object.keys(files).sort().flatMap((f) => files[f].split('\n').filter(Boolean).map((l) => {
    const { n, ...c } = JSON.parse(l); // n is only the authoring index
    return c;
  })),
  ...lessons,
];

const ids = new Set<string>();
export const allCards: Card[] = rows.map((c) => {
  let id = hash(c.front);
  while (ids.has(id)) id += 'x';
  ids.add(id);
  return { ...c, id };
});
