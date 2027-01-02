import fs from 'node:fs';
const f=process.argv[2];let s=fs.readFileSync(f,'utf8');
const P=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
for(const [a,b] of P){if(!s.includes(a)){console.log('MISSING',a.slice(0,40));continue}s=s.replace(a,b)}
fs.writeFileSync(f,s);
