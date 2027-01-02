import fs from 'fs';
const L=fs.readFileSync('.work/bk-old/t-23.jsonl','utf8').trim().split('\n');
const [a,b]=process.argv.slice(2).map(Number);
for(let i=a;i<b;i++){const o=JSON.parse(L[i]);console.log(i,o.slug,'\nH:',o.hook,'\nD:',o.desc,'\nC:',o.concepts.map(c=>c.t).join('; '),'\nT:',(o.takeaways||[]).join(' / '));}
