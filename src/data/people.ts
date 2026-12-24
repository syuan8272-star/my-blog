// Biographies live in src/data/people/*.jsonl (10-slide deep-dive): {slug,name,role,hook,sub,wiki[],imgq, roots|early|break|crisis|rise:{era,title,body}, ops:{title,items[3]}, shadow:{title,body}, tl:{title,items[4-5]}, pb:{title,items[3]}}. Image: /assets/people/<slug>.jpg (scripts/people-images.mjs).
export type Arc = { era: string; title: string; body: string };
export type Person = { slug: string; name: string; role: string; hook: string; sub: string; wiki: string[]; imgq: string; roots: Arc; early: Arc; break: Arc; crisis: Arc; rise: Arc; ops: { title: string; items: string[] }; shadow: { title: string; body: string }; tl: { title: string; items: string[] }; pb: { title: string; items: string[] } };
const files = import.meta.glob('./people/*.jsonl', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
import { existsSync } from 'node:fs';
const seen = new Set<string>();
// a biography needs its picture: anything without one is left out of the feed
export const people: Person[] = Object.keys(files).sort()
  .flatMap((f) => files[f].split('\n').filter(Boolean).map((l) => JSON.parse(l) as Person))
  .filter((p) => p.hook && p.roots && p.rise && p.ops?.items?.length && p.shadow && p.tl?.items?.length && p.pb?.items?.length && existsSync(`public/assets/people/${p.slug}.jpg`))
  .filter((p) => !seen.has(p.slug) && seen.add(p.slug));
