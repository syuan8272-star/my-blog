import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const old=readFileSync('src/data/how/h08.jsonl','utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
const m={};
for(const f of readdirSync('.rwork/hr/work08').filter(f=>/^p\d+\.jsonl$/.test(f)))
 for(const l of readFileSync('.rwork/hr/work08/'+f,'utf8').split('\n').filter(Boolean)){const c=JSON.parse(l);m[c.slug]=c.slides;}
const out=old.filter(o=>m[o.slug]).map(o=>({slug:o.slug,name:o.name,thing:o.thing,wiki:o.wiki,slides:m[o.slug]}));
writeFileSync('.rwork/hr/r08.jsonl',out.map(o=>JSON.stringify(o)).join('\n')+'\n');
console.log(out.length+' merged');
