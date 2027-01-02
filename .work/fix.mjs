import fs from 'fs';
const [f,...pairs]=process.argv.slice(2);let s=fs.readFileSync(f,'utf8');
const j=JSON.parse(fs.readFileSync(pairs[0],'utf8'));
for(const [a,b] of j){if(!s.includes(a)){console.log('MISSING',a);continue}s=s.replace(a,b)}
fs.writeFileSync(f,s);
