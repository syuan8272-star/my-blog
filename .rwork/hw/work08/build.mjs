import fs from 'fs';
const all=[];
for (const f of ['c1','c2','c3','c4','c5']) { const m = await import('./'+f+'.mjs'); all.push(...m.default); }
const out = all.map(([slug,name,thing,wiki,sl])=>JSON.stringify({slug:'h08-'+slug,name,thing,wiki,slides:sl.map(([t,x,q])=>({t,x,q:q||''}))}));
fs.writeFileSync('../h08.jsonl', out.join('\n')+'\n');
console.log(out.length);
