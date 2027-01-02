import fs from 'fs';
let all=[];
for (const f of fs.readdirSync('.').filter(f=>/^p\d+\.mjs$/.test(f)).sort()) all.push(...(await import('./'+f)).default);
fs.writeFileSync('../h12.jsonl', all.map(([s,name,thing,wiki,sl])=>JSON.stringify({slug:'h12-'+s,name,thing,wiki,slides:sl.map(([t,x,q])=>({t,x,q}))})).join('\n')+'\n');
console.log(all.length);
