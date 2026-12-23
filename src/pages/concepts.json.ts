import { concepts } from '../data/concepts';

// Compact rows: [slug, name, topic, hook, def, ex, why, apply]
export const GET = () =>
  new Response(JSON.stringify(concepts.map((c) => [c.slug, c.name, c.topic, c.hook, c.def, c.ex, c.why, c.apply])), {
    headers: { 'Content-Type': 'application/json' },
  });
