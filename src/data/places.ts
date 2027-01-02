// Places live in src/data/places/*.jsonl: {slug,name,country,hook,wiki,slides:[{t,x,q}] x3-5}. Cover picture: /assets/places/<slug>.jpg; slide n picture: /assets/places/<slug>-<n>.jpg (scripts/places-images.mjs, q = Commons search words).
export type PlaceSlide = { t: string; x: string; q: string };
export type Place = { slug: string; name: string; country: string; hook: string; wiki: string; slides: PlaceSlide[] };
const files = import.meta.glob('./places/*.jsonl', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
import { existsSync } from 'node:fs';
const seen = new Set<string>();
// a place needs its cover picture: anything without one is left out of the feed
export const places: Place[] = Object.keys(files).sort()
  .flatMap((f) => files[f].split('\n').filter(Boolean).map((l) => JSON.parse(l) as Place))
  .filter((p) => p.name && p.country && p.hook && p.slides?.length >= 3 && existsSync(`public/assets/places/${p.slug}.jpg`))
  .filter((p) => !seen.has(p.slug) && seen.add(p.slug));
