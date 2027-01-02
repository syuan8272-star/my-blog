import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const d='.rwork/hr/work19/'; const all={};
for (const f of readdirSync(d).filter(f=>/^[a-z]\.mjs$/.test(f))) Object.assign(all,(await import('./'+f)).default);
const old=readFileSync('src/data/how/h19.jsonl','utf8').split('\n').filter(Boolean).map(JSON.parse);
const out=old.filter(o=>all[o.slug]).map(o=>JSON.stringify({slug:o.slug,name:o.name,thing:o.thing,wiki:o.wiki,slides:all[o.slug].map(([t,x])=>({t,x}))}));
writeFileSync('.rwork/hr/r19.jsonl',out.join('\n')+'\n'); console.log(out.length,'cards');
