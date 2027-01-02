import fs from 'node:fs';
const d='.rwork/hr/work15/';
const mine={};
for(const f of fs.readdirSync(d).filter(f=>/^[a-z]\.txt$/.test(f)).sort()){let cur;for(const l of fs.readFileSync(d+f,'utf8').split('\n')){if(l.startsWith('## '))mine[cur=l.slice(3).trim()]=[];else if(l.trim()){const i=l.indexOf(' | ');mine[cur].push({t:l.slice(0,i),x:l.slice(i+3)})}}}
const old=fs.readFileSync('src/data/how/h15.jsonl','utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
const out=old.filter(o=>mine[o.slug]).map(o=>JSON.stringify({slug:o.slug,name:o.name,thing:o.thing,wiki:o.wiki,slides:mine[o.slug]}));
fs.writeFileSync('.rwork/hr/r15.jsonl',out.join('\n')+'\n');console.log(out.length,'cards; missing',old.filter(o=>!mine[o.slug]).length);
