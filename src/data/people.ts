// Biographies live in src/data/people/*.jsonl: {slug,name,role,hook,sub,wiki[],imgq,arc[5]:{era,title,body},tl:{title,items[4]},pb:{title,items[3]}}. Image: /assets/people/<slug>.jpg (scripts/people-images.mjs).
export type Arc = { era: string; title: string; body: string };
export type Person = { slug: string; name: string; role: string; hook: string; sub: string; wiki: string[]; imgq: string; arc: Arc[]; tl: { title: string; items: string[] }; pb: { title: string; items: string[] } };
const files = import.meta.glob('./people/*.jsonl', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
import { existsSync } from 'node:fs';
const seen = new Set<string>();
// a biography needs its picture: anything without one is left out of the feed
export const people: Person[] = Object.keys(files).sort()
  .flatMap((f) => files[f].split('\n').filter(Boolean).map((l) => JSON.parse(l) as Person))
  .filter((p) => p.hook && p.arc?.length === 5 && p.tl?.items?.length && p.pb?.items?.length && existsSync(`public/assets/people/${p.slug}.jpg`))
  .filter((p) => !seen.has(p.slug) && seen.add(p.slug));
