import { stories } from '../data/stories';

// Compact rows: [slug, hook, desc, body, title]
export const GET = () =>
  new Response(JSON.stringify(stories.map((s) => [s.slug, s.hook, s.desc, s.body, s.title || ''])), {
    headers: { 'Content-Type': 'application/json' },
  });
