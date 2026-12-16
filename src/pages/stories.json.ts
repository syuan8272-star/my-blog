import { stories } from '../data/stories';

// Compact rows: [slug, hook, desc, body]
export const GET = () =>
  new Response(JSON.stringify(stories.map((s) => [s.slug, s.hook, s.desc, s.body])), {
    headers: { 'Content-Type': 'application/json' },
  });
