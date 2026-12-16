// Books live in src/data/books/*.jsonl: {slug, short, author, hook, desc, concepts[{t,p,e,x,l}], takeaways[], action[]}. Cover: /assets/books/<slug>.jpg (scripts/book-covers.mjs), text cover if missing.
export type Book = { slug: string; short: string; author: string; hook: string; desc: string; concepts: { t: string; p: string; e: string; x: string; l: string }[]; takeaways: string[]; action: string[] };
const files = import.meta.glob('./books/*.jsonl', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const seen = new Set<string>();
export const books: Book[] = Object.keys(files).sort()
  .flatMap((f) => files[f].split('\n').filter(Boolean).map((l) => JSON.parse(l) as Book))
  .filter((b) => b.hook && b.desc && b.concepts?.length && !seen.has(b.slug) && seen.add(b.slug));
