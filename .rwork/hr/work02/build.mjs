// joins hand-written slide text files with card metadata from the input
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const d = '.rwork/hr/work02/';
const txt = {};
for (const f of readdirSync(d).filter((f) => /^b\d+\.txt$/.test(f))) {
  let slug;
  for (const line of readFileSync(d + f, 'utf8').split('\n')) {
    if (line.startsWith('@')) { slug = line.slice(1).trim(); txt[slug] = []; }
    else if (line.includes(' | ') && slug) { const i = line.indexOf(' | '); txt[slug].push({ t: line.slice(0, i).trim(), x: line.slice(i + 3).trim() }); }
  }
}
const old = readFileSync('src/data/how/h02.jsonl', 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const out = old.map((o) => ({ slug: o.slug, name: o.name, thing: o.thing, wiki: o.wiki, slides: txt[o.slug] || [] }));
writeFileSync('.rwork/hr/r02.jsonl', out.map((o) => JSON.stringify(o)).join('\n') + '\n');
