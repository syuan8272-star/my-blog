// Cards live in plain-text packs (src/data/packs/<topic>.txt).
//   @topic science      -> topic for the lines below (must be a TOPICS key)
//   @sub Planets        -> small label shown above the card
//   @fwd Q => A         -> template: each "a | b" line also makes a card (b is {1}, a is {0})
//   @rev Q => A         -> second template, for the opposite direction
//   @plain              -> clear templates; lines are literal "front | back"
export const TOPICS = {
  science: { name: 'Science', icon: '🔬', color: '#10B981', blurb: 'Space, nature, the human body' },
  technology: { name: 'Technology', icon: '💻', color: '#3B82F6', blurb: 'How everyday tech works' },
  history: { name: 'History', icon: '🏛️', color: '#F59E0B', blurb: 'People, places and turning points' },
  psychology: { name: 'Psychology', icon: '🧠', color: '#EC4899', blurb: 'Why we think and act as we do' },
  finance: { name: 'Money', icon: '💰', color: '#84CC16', blurb: 'Saving, spending, how money works' },
  languages: { name: 'Languages', icon: '🌐', color: '#06B6D4', blurb: 'Handy words and phrases' },
  health: { name: 'Health', icon: '🏃', color: '#EF4444', blurb: 'Sleep, food, exercise, feeling well' },
  philosophy: { name: 'Philosophy', icon: '🤔', color: '#8B5CF6', blurb: 'Big questions, simply put' },
  productivity: { name: 'Productivity', icon: '⚡', color: '#F97316', blurb: 'Focus, habits, getting things done' },
  creativity: { name: 'Creativity', icon: '🎨', color: '#D946EF', blurb: 'Art, writing, music, ideas' },
  geography: { name: 'World', icon: '🌍', color: '#14B8A6', blurb: 'Countries, capitals, landmarks' },
  entertainment: { name: 'Screen & Page', icon: '🎬', color: '#E11D48', blurb: 'Movies, TV, books, anime, characters' },
  music: { name: 'Music', icon: '🎵', color: '#7C3AED', blurb: 'Albums, bands, songs, artists' },
  gaming: { name: 'Gaming', icon: '🎮', color: '#2563EB', blurb: 'Video games, consoles, game studios' },
  nature: { name: 'Nature', icon: '🦁', color: '#16A34A', blurb: 'Animals, species, endangered life' },
  sports: { name: 'Sports', icon: '⚽', color: '#EA580C', blurb: 'Games, athletes, records' },
  food: { name: 'Food', icon: '🍜', color: '#CA8A04', blurb: 'Dishes, cheeses and drinks of the world' },
  trivia: { name: 'Random Trivia', icon: '🎲', color: '#64748B', blurb: 'Anything goes' },
} as const;
export type Topic = keyof typeof TOPICS;

export type Card = { id: string; topic: Topic; sub: string; front: string; back: string };

const files = import.meta.glob('./packs/*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const fill = (t: string, a: string, b: string) => t.replaceAll('{0}', a).replaceAll('{1}', b);

// stable id from the question, so saved/seen state survives pack edits
const hash = (s: string) => { let h = 5381; for (const c of s) h = (h * 33) ^ c.charCodeAt(0); return (h >>> 0).toString(36); };

function parse(): Card[] {
  const out: Card[] = [];
  const seen = new Set<string>();
  const ids = new Set<string>();
  for (const [file, text] of Object.entries(files)) {
    let topic = '' as Topic, sub = '', fwd = '', rev = '';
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
        else if (cmd === '@plain') fwd = rev = '';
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

export const allCards = parse();
