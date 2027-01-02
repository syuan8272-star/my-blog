import fs from 'fs';
const l=fs.readFileSync('.work/bk-old/t-31.jsonl','utf8').trim().split('\n');
const [a,b]=process.argv.slice(2).map(Number);
for(const x of l.slice(a,b)){const o=JSON.parse(x);console.log(o.slug,'\nH:',o.hook,'\nD:',o.desc,'\nC:',o.concepts.map(c=>c.t+' :: '+c.e).join('\n  '),'\nT:',(o.takeaways||[]).join(' / '),'\n')}
