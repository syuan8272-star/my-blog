import { writeFileSync, readdirSync } from 'node:fs';
const all = [];
for (const f of readdirSync('.').filter((f) => /^p\d\.mjs$/.test(f)).sort()) { const m = await import('./' + f); all.push(...m.default); }
const out = all.map(([slug, name, thing, wiki, sl]) => JSON.stringify({ slug: 'h06-' + slug, name, thing, wiki, slides: sl.map(([t, x, q]) => ({ t, x, q })) }));
writeFileSync('../h06.jsonl', out.join('\n') + '\n');
console.log(out.length);
