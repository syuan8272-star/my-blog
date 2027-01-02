import fs from 'node:fs';
const d='.rwork/hr/work12/';
const map={};let cur;
for(const f of fs.readdirSync(d).filter(f=>/^[a-z]\.txt$/.test(f)))for(const l of fs.readFileSync(d+f,'utf8').split('\n')){
 if(l.startsWith('# ')){cur=l.slice(2).trim();map[cur]=[];}
 else if(l.trim()){const i=l.indexOf(' | ');map[cur].push({t:l.slice(0,i).trim(),x:l.slice(i+3).trim()});}}
const old=fs.readFileSync('src/data/how/h12.jsonl','utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
const out=old.map(o=>({slug:o.slug,name:o.name,thing:o.thing,wiki:o.wiki,slides:map[o.slug]||[]}));
fs.writeFileSync('.rwork/hr/r12.jsonl',out.map(o=>JSON.stringify(o)).join('\n')+'\n');
