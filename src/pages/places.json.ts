import { existsSync } from 'node:fs';
import { places } from '../data/places';

// Compact rows: [slug, name, country, hook, slides[[title, text, image or '']]]; a slide's picture is left out when the file is missing
export const GET = () =>
  new Response(JSON.stringify(places.map((p) => [p.slug, p.name, p.country, p.hook, p.slides.map((s, n) => [s.t, s.x, existsSync(`public/assets/places/${p.slug}-${n + 1}.jpg`) ? `/assets/places/${p.slug}-${n + 1}.jpg` : ''])])), {
    headers: { 'Content-Type': 'application/json' },
  });
