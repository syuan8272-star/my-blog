import {readFileSync,writeFileSync} from 'node:fs';
const P=(await import(new URL(process.argv[2],'file://'+process.cwd()+'/'))).default;
const L=readFileSync('.work/t-32.new.jsonl','utf8').trim().split('\n').map(JSON.parse);
for(const [slug,t,f,v] of P){const b=L.find(o=>o.slug===slug);const c=b.concepts.find(c=>c.t===t);if(!c){console.log('NOTFOUND',slug,t);continue}c[f]=v}
writeFileSync('.work/t-32.new.jsonl',L.map(o=>JSON.stringify(o)).join('\n')+'\n');
