import flags from '../data/trivia/flags.json';

// Questions live in src/data/trivia/q*.jsonl: {q, a:[correct, wrong, wrong, wrong]} or {q, tf:boolean}. Flags: {code: name}, pictures in /assets/trivia/flags/<code>.png.
const files = import.meta.glob('../data/trivia/q*.jsonl', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
export const GET = () =>
  new Response(JSON.stringify({
    q: Object.keys(files).sort().flatMap((f) => files[f].split('\n').filter(Boolean).map((l) => JSON.parse(l))),
    f: flags,
  }), { headers: { 'Content-Type': 'application/json' } });
