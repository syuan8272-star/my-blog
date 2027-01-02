import fs from 'fs';
const l=fs.readFileSync('.work/bk-old/t-20.jsonl','utf8').trim().split('\n');
const [a,b]=process.argv.slice(2).map(Number);
for(let i=a;i<b;i++){const o=JSON.parse(l[i]);console.log(`#${i} ${o.slug}\nH: ${o.hook}\nD: ${o.desc}`);
for(const c of o.concepts)console.log(' -',c.t,'::',(c.p||'').slice(0,100));
console.log('T:',o.takeaways.join(' | '));}
