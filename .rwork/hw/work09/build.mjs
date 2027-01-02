import { readdirSync, writeFileSync } from 'node:fs';
const out = [];
for (const f of readdirSync('.').filter(f => /^b\d\.mjs$/.test(f)).sort()) {
  const m = await import('./' + f);
  for (const [slug, name, thing, wiki, sl] of m.default)
    out.push(JSON.stringify({ slug: 'h09-' + slug, name, thing, wiki, slides: sl.map(([t, x, q]) => ({ t, x, q })) }));
}
writeFileSync('../h09.jsonl', out.join('\n') + '\n');
console.log(out.length);
