// "How it works" cards live in src/data/how/*.jsonl: {slug,name (cover question),thing,wiki,slides:[{t,x,q}] x5-9}. Cover: /assets/how/<slug>.jpg; slide n picture: /assets/how/<slug>-<n>.jpg when q is not empty (scripts/how-images.mjs).
export type HowSlide = { t: string; x: string; q: string };
export type How = { slug: string; name: string; thing: string; wiki: string; slides: HowSlide[] };
const files = import.meta.glob('./how/*.jsonl', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
import { existsSync } from 'node:fs';
const seen = new Set<string>();
// a card needs its cover picture: anything without one is left out of the feed
export const how: How[] = Object.keys(files).sort()
  .flatMap((f) => files[f].split('\n').filter(Boolean).map((l) => JSON.parse(l) as How))
  .filter((h) => h.name && h.thing && h.slides?.length >= 5 && existsSync(`public/assets/how/${h.slug}.jpg`))
  .filter((h) => !seen.has(h.slug) && seen.add(h.slug));
