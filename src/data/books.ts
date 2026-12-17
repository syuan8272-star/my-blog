// Books live in src/data/books/*.jsonl: {slug, short, author, hook, desc, concepts[{t,p,e,x,l}], takeaways[], action[]}. Cover: /assets/books/<slug>.jpg (scripts/book-covers.mjs), text cover if missing.
export type Book = { slug: string; short: string; author: string; hook: string; desc: string; concepts: { t: string; p: string; e: string; x: string; l: string }[]; takeaways: string[]; action: string[] };
const files = import.meta.glob('./books/*.jsonl', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const seen = new Set<string>();
// same book under two slugs ("the-enchiridion" / "enchiridion"): key on the title too
const key = (t: string) => t.toLowerCase().replace(/&amp;/g, 'and').replace(/^(the|a|an)\s+/, '').replace(/[^a-z0-9]/g, '');
export const books: Book[] = Object.keys(files).sort()
  .flatMap((f) => files[f].split('\n').filter(Boolean).map((l) => JSON.parse(l) as Book))
  .filter((b) => b.hook && b.desc && b.concepts?.length && !seen.has(b.slug) && !seen.has(key(b.short)) && seen.add(b.slug) && seen.add(key(b.short)));
