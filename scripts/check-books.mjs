/// usage: node scripts/check-books.mjs src/data/books/<file>.jsonl  — exits 1 on any malformed book
import { readFileSync } from 'node:fs';
let bad = 0;
const strict = !!process.env.STRICT; // new batches: 7-8 concepts, evidence >= 60 chars
const w = (m) => { console.log(m); bad++; };
for (const f of process.argv.slice(2)) {
  readFileSync(f, 'utf8').split('\n').filter(Boolean).forEach((l, i) => {
    let b; try { b = JSON.parse(l); } catch { return w(`${f}:${i + 1} invalid JSON`); }
    const id = `${f}:${i + 1} ${b.slug}`;
    for (const k of ['slug', 'short', 'author', 'hook', 'desc']) if (!b[k] || typeof b[k] !== 'string') w(`${id} missing ${k}`);
    if (!/^[a-z0-9-]+$/.test(b.slug || '')) w(`${id} bad slug`);
    if (!Array.isArray(b.concepts) || b.concepts.length < 5 || b.concepts.length > 9) w(`${id} needs 5-9 concepts`);
    if (strict && (b.concepts?.length || 0) < 7) w(`${id} strict: needs 7-8 concepts`);
    for (const c of b.concepts || []) for (const k of ['t', 'p', 'e', 'x', 'l']) if (!c[k] || c[k].length > 400) w(`${id} concept "${c.t}" bad ${k}`);
    for (const c of b.concepts || []) if (strict && c.e && c.e.length < 60) w(`${id} strict: evidence too thin in "${c.t}"`);
    for (const k of ['takeaways', 'action']) if (!Array.isArray(b[k]) || b[k].length < 3 || b[k].some((s) => typeof s !== 'string')) w(`${id} needs >=3 ${k}`);
  });
}
console.log(bad ? `${bad} problems` : 'ok'); process.exit(bad ? 1 : 0);
