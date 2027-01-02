import fs from 'node:fs';
const old=fs.readFileSync('src/data/how/h01.jsonl','utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
const m={};
for(const f of fs.readdirSync('.rwork/hr/work01').filter(f=>/^p\d+\.jsonl$/.test(f))){
  for(const chunk of fs.readFileSync('.rwork/hr/work01/'+f,'utf8').split(/\n(?=\{"slug")/)){ if(!chunk.trim())continue; const o=JSON.parse(chunk); m[o.slug]=o.slides; }
}
const out=old.filter(o=>m[o.slug]).map(o=>({slug:o.slug,name:o.name,thing:o.thing,wiki:o.wiki,slides:m[o.slug].map(s=>({t:s.t,x:s.x}))}));
fs.writeFileSync('.rwork/hr/r01.jsonl',out.map(o=>JSON.stringify(o)).join('\n')+'\n');
console.log(out.length,'cards');
