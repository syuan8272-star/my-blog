import {readFileSync,writeFileSync} from 'node:fs';
const old=readFileSync('src/data/how/h06.jsonl','utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
const m={};let cur;
for(const p of ['p1','p2'])for(const l of readFileSync(`.rwork/hr/work06/${p}.txt`,'utf8').split('\n')){if(!l.trim())continue;if(l[0]==='@'){cur=l.slice(1).trim();m[cur]=[];}else{const i=l.indexOf(' | ');m[cur].push({t:l.slice(0,i),x:l.slice(i+3)});}}
for(const l of readFileSync('.rwork/hr/work06/ov.txt','utf8').split('\n')){if(l[0]==='@'){cur=l.slice(1).trim();}else if(l.trim()){const [s,n]=cur.split('#');m[s][n-1].x=l;}}
writeFileSync('.rwork/hr/r06.jsonl',old.map(o=>JSON.stringify({slug:o.slug,name:o.name,thing:o.thing,wiki:o.wiki,slides:m[o.slug]||[]})).join('\n')+'\n');
