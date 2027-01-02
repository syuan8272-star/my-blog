import fs from 'fs';
const all=[];
for (const f of ['a','b','c','d','e']) { const m=await import('./'+f+'.mjs'); all.push(...m.default); }
const out=all.map(([s,name,thing,wiki,sl])=>JSON.stringify({slug:'h02-'+s,name,thing,wiki,slides:sl.map(([t,x,q])=>({t,x,q}))}));
fs.writeFileSync('../h02.jsonl',out.join('\n')+'\n');
console.log(out.length);
