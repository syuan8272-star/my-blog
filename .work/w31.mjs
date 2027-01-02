import fs from 'fs';
// usage: node w31.mjs batchfile ; batchfile exports array
const f=process.argv[2];
const arr=(await import('./'+f)).default;
const out=arr.map(b=>JSON.stringify({slug:b[0],short:b[1],author:b[2],hook:b[3],desc:b[4],concepts:b[5].map(c=>({t:c[0],p:c[1],e:c[2],x:c[3]})),takeaways:b[6]})).join('\n')+'\n';
fs.appendFileSync('t-31.new.jsonl',out);
