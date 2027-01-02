import fs from 'node:fs';
const f=process.argv[2]; let t=fs.readFileSync(f,'utf8');
const R=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
for(const [a,b] of R){ if(!t.includes(a)){console.log('MISSING',a.slice(0,50));continue} t=t.replace(a,b)}
fs.writeFileSync(f,t);
