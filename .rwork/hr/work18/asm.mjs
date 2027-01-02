import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const D = '.rwork/hr/work18/';
const all = {};
for (const f of readdirSync(D).filter((f) => /^b\d+\.mjs$/.test(f))) Object.assign(all, (await import('./' + f)).default);
const old = readFileSync('src/data/how/h18.jsonl', 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const out = old.map((o) => ({ slug: o.slug, name: o.name, thing: o.thing, wiki: o.wiki, slides: (all[o.slug] || []).map(([t, x]) => ({ t, x })) }));
writeFileSync('.rwork/hr/r18.jsonl', out.map((c) => JSON.stringify(c)).join('\n') + '\n');
