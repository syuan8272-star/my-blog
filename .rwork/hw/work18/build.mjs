import { writeFileSync } from 'node:fs';
const all = [];
for (const f of ['p1','p2','p3','p4','p5']) all.push(...(await import('./'+f+'.mjs')).default);
const out = all.map(([slug,name,thing,wiki,sl]) => JSON.stringify({slug:'h18-'+slug,name,thing,wiki,slides:sl.map(([t,x,q])=>({t,x,q}))}));
writeFileSync('../h18.jsonl', out.join('\n')+'\n');
console.log(out.length);
