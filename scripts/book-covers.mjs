// Downloads missing covers from Open Library into public/assets/books/<slug>.jpg. Run: node scripts/book-covers.mjs [file-regex]
import { readdirSync, readFileSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
mkdirSync('public/assets/books', { recursive: true });
const rows = readdirSync('src/data/books').filter((f) => f.endsWith('.jsonl') && new RegExp(process.argv[2] || '').test(f)) // optional arg: only files matching this regex, e.g. '^n[57]-'
  .flatMap((f) => readFileSync(`src/data/books/${f}`, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)));
for (const b of rows) {
  const out = `public/assets/books/${b.slug}.jpg`;
  if (existsSync(out)) continue;
  try {
    const q = new URLSearchParams({ title: b.short, author: b.author, limit: '5', fields: 'cover_i,title' });
    const { docs } = await (await fetch(`https://openlibrary.org/search.json?${q}`)).json();
    const id = docs?.find((d) => d.cover_i)?.cover_i;
    if (!id) { console.log('no cover:', b.slug); continue; }
    const img = await fetch(`https://covers.openlibrary.org/b/id/${id}-L.jpg?default=false`);
    const buf = Buffer.from(await img.arrayBuffer());
    if (!img.ok || buf.length < 5000) { console.log('bad cover:', b.slug); continue; }
    writeFileSync(out, buf); console.log('ok', b.slug);
  } catch (e) { console.log('fail', b.slug, e.message); }
  await new Promise((r) => setTimeout(r, 400)); // be polite to Open Library
}
