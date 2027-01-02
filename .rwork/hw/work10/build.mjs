import fs from 'fs';
let all=[];
for (const f of fs.readdirSync('.').filter(f=>/^[a-z]\.mjs$/.test(f)).sort()) all.push(...(await import('./'+f)).default);
fs.writeFileSync('../h10.jsonl', all.map(([slug,name,thing,wiki,sl])=>JSON.stringify({slug,name,thing,wiki,slides:sl.map(([t,x,q])=>({t,x,q}))})).join('\n')+'\n');
console.log(all.length,'cards');
