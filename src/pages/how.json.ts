import { how } from '../data/how';

// Compact rows: [slug, question, thing, slides[[title, text]]]
export const GET = () =>
  new Response(JSON.stringify(how.map((h) => [h.slug, h.name, h.thing, h.slides.map((s) => [s.t, s.x])])), {
    headers: { 'Content-Type': 'application/json' },
  });
