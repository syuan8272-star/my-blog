import {readFileSync,writeFileSync} from 'node:fs';
const [f,...rest]=process.argv.slice(2);let s=readFileSync(f,'utf8');
const pairs=JSON.parse(readFileSync(rest[0],'utf8'));
for(const [a,b] of pairs){if(!s.includes(a)){console.log('MISSING',a.slice(0,50));continue}s=s.replace(a,b)}
writeFileSync(f,s);
