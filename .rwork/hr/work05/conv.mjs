import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const old = readFileSync('src/data/how/h05.jsonl', 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const map = {}; let cur;
for (const f of readdirSync('.rwork/hr/work05').filter((f) => /^b\d+\.txt$/.test(f)).sort()) {
  for (const l of readFileSync('.rwork/hr/work05/' + f, 'utf8').split('\n')) {
    if (!l.trim()) continue;
    if (l[0] === '=') { cur = l.slice(1).trim(); map[cur] = []; continue; }
    const i = l.indexOf(' | '); map[cur].push({ t: l.slice(0, i).trim(), x: l.slice(i + 3).trim() });
  }
}
const out = old.filter((o) => map[o.slug]).map((o) => JSON.stringify({ slug: o.slug, name: o.name, thing: o.thing, wiki: o.wiki, slides: map[o.slug] }));
writeFileSync('.rwork/hr/r05.jsonl', out.join('\n') + '\n');
console.log(out.length + ' cards');
