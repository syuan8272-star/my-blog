// Concept cards live in src/data/concepts/*.jsonl: {slug, name, topic, hook, def, ex, why, apply[], wiki[], imgq}. Image: /assets/concepts/<slug>.jpg (scripts/concepts-images.mjs).
export type Concept = { slug: string; name: string; topic: string; hook: string; def: string; ex: string; why: string; apply: string[]; wiki: string[]; imgq: string };
const files = import.meta.glob('./concepts/*.jsonl', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
import { existsSync } from 'node:fs';
const seen = new Set<string>();
// a card needs its picture: anything without one is left out of the feed
export const concepts: Concept[] = Object.keys(files).sort()
  .flatMap((f) => files[f].split('\n').filter(Boolean).map((l) => JSON.parse(l) as Concept))
  .filter((c) => c.hook && c.def && c.ex && c.apply?.length && existsSync(`public/assets/concepts/${c.slug}.jpg`))
  .filter((c) => !seen.has(c.slug) && seen.add(c.slug));
