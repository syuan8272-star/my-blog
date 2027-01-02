import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const d = '.rwork/hr/work09/';
const S = {}; let cur;
for (const f of readdirSync(d).filter((f) => f.endsWith('.txt')).sort())
  for (const l of readFileSync(d + f, 'utf8').split('\n')) {
    if (l.startsWith('## ')) S[(cur = l.slice(3).trim())] = [];
    else if (l.includes(' | ')) { const i = l.indexOf(' | '); S[cur].push({ t: l.slice(0, i).trim(), x: l.slice(i + 3).trim() }); }
  }
const old = readFileSync('src/data/how/h09.jsonl', 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
const out = old.filter((o) => S[o.slug]).map((o) => JSON.stringify({ slug: o.slug, name: o.name, thing: o.thing, wiki: o.wiki, slides: S[o.slug] }));
writeFileSync('.rwork/hr/r09.jsonl', out.join('\n') + '\n');
console.log(out.length, 'cards');
