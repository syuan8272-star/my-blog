import { writeFileSync } from 'fs';
const all = [];
for (const f of ['c1','c2','c3','c4','c5']) { const m = await import(`./${f}.mjs`); all.push(...m.default); }
const out = all.map(([slug,name,thing,wiki,slides]) => JSON.stringify({slug:'h15-'+slug,name,thing,wiki,slides:slides.map(([t,x,q])=>({t,x,q}))}));
writeFileSync(new URL('../h15.jsonl', import.meta.url).pathname, out.join('\n')+'\n');
console.log(out.length);
