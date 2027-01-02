import fs from 'node:fs';
const d='.rwork/hr/work13/';
const old=fs.readFileSync('src/data/how/h13.jsonl','utf8').split('\n').filter(Boolean).map(JSON.parse);
const m={};
for(const f of fs.readdirSync(d).filter(f=>/^p\d+\.jsonl$/.test(f)))for(const l of fs.readFileSync(d+f,'utf8').split('\n').filter(Boolean)){const c=JSON.parse(l);m[c.slug]=c.slides}
const out=old.filter(o=>m[o.slug]).map(o=>({slug:o.slug,name:o.name,thing:o.thing,wiki:o.wiki,slides:m[o.slug]}));
fs.writeFileSync('.rwork/hr/r13.jsonl',out.map(c=>JSON.stringify(c)).join('\n')+'\n');
console.log(out.length,'cards; missing:',old.filter(o=>!m[o.slug]).length);
