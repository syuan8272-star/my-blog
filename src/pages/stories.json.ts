import { stories } from '../data/stories';

// Compact rows: [slug, hook, desc, body, title, slide titles]
export const GET = () =>
  new Response(JSON.stringify(stories.map((s) => [s.slug, s.hook, s.desc, s.body, s.title || '', s.st || []])), {
    headers: { 'Content-Type': 'application/json' },
  });
