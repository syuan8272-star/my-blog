import { existsSync } from 'node:fs';
import { how } from '../data/how';

// Compact rows: [slug, question, thing, slides[[title, text, image or '']]]
export const GET = () =>
  new Response(JSON.stringify(how.map((h) => [h.slug, h.name, h.thing, h.slides.map((s, n) => [s.t, s.x, existsSync(`public/assets/how/${h.slug}-${n + 1}.jpg`) ? `/assets/how/${h.slug}-${n + 1}.jpg` : ''])])), {
    headers: { 'Content-Type': 'application/json' },
  });
