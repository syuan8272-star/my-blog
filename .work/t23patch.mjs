import fs from 'fs';
const P=(await import(process.argv[2]+'?'+Date.now())).default; // [[slug,title,field,text]]
const f='t-23.new.jsonl';const L=fs.readFileSync(f,'utf8').trim().split('\n').map(l=>JSON.parse(l));
for(const [s,t,k,v] of P){const b=L.find(o=>o.slug===s);if(!b){console.log('no',s);continue}
 if(t==='_'){b[k]=v;continue}const c=b.concepts.find(c=>c.t===t);if(!c){console.log('no',s,t);continue}c[k]=v}
fs.writeFileSync(f,L.map(o=>JSON.stringify(o)).join('\n')+'\n');
