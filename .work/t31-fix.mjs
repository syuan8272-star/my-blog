import fs from 'fs';
const f=process.argv[2];let s=fs.readFileSync(f,'utf8');
const P=JSON.parse(fs.readFileSync(0,'utf8'));
for(const [a,b] of P){if(!s.includes(a)){console.log('MISSING',a);continue}s=s.replace(a,b)}
fs.writeFileSync(f,s);
