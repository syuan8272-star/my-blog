import fs from 'fs';
const d='.rwork/hr/work16/';const m={};let cur;
for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.txt')).sort())for(const l of fs.readFileSync(d+f,'utf8').split('\n')){
 if(l.startsWith('## ')){cur=l.slice(3).trim();m[cur]=[];}else if(l.trim()){const i=l.indexOf(' | ');m[cur].push({t:l.slice(0,i).trim(),x:l.slice(i+3).trim()});}}
const out=fs.readFileSync('src/data/how/h16.jsonl','utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l)).filter(o=>m[o.slug]||process.argv[2]!=='p').map(o=>JSON.stringify({slug:o.slug,name:o.name,thing:o.thing,wiki:o.wiki,slides:m[o.slug]||[]}));
fs.writeFileSync('.rwork/hr/r16.jsonl',out.join('\n')+'\n');
