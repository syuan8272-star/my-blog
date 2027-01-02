import { writeFileSync, readdirSync } from 'node:fs';
const out = [];
for (const f of readdirSync('.').filter((f) => /^b\d\.mjs$/.test(f)).sort()) {
  const { default: cards } = await import('./' + f);
  for (const [slug, name, thing, wiki, sl] of cards) out.push(JSON.stringify({ slug: 'h16-' + slug, name, thing, wiki, slides: sl.map(([t, x, q]) => ({ t, x, q })) }));
}
writeFileSync('../h16.jsonl', out.join('\n') + '\n');
console.log(out.length);
