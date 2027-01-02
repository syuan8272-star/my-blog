import fs from 'fs';
const all=[];
for (const f of ['a','b','c','d','e']) all.push(...(await import(`./${f}.mjs`)).default);
const out=all.map(([slug,name,thing,wiki,sl])=>JSON.stringify({slug,name,thing,wiki,slides:sl.map(([t,x,q])=>({t,x,q}))}));
fs.writeFileSync('../h11.jsonl',out.join('\n')+'\n');
console.log(out.length);
