import fs from 'fs';
const l=fs.readFileSync('.work/bk-old/t-03.jsonl','utf8').trim().split('\n').map(JSON.parse);
const [a,b]=process.argv.slice(2).map(Number);
for(let i=a;i<b;i++){const o=l[i];console.log(i,o.slug,'\nH:',o.hook,'\nD:',o.desc,'\nC:',o.concepts.map(c=>c.t+' :: '+(c.e||c.p||'').slice(0,90)).join('\n   '),'\nT:',o.takeaways.join(' / '),'\n')}
