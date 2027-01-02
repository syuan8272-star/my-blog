import {readFileSync,writeFileSync} from 'node:fs';
const f=process.argv[2];let t=readFileSync(f,'utf8');
const P=JSON.parse(readFileSync(process.argv[3],'utf8'));
for(const [a,b] of P){if(!t.includes(a)){console.log('MISSING: '+a.slice(0,50));continue}t=t.replace(a,b)}
writeFileSync(f,t);
