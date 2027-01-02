import fs from 'node:fs';
const d='src/data/stories/';const all={};
for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.jsonl')))for(const l of fs.readFileSync(d+f,'utf8').split('\n').filter(Boolean)){const o=JSON.parse(l);all[o.slug]=o}
const ch=JSON.parse(fs.readFileSync('.cwork/redo.json','utf8'));const n=+process.argv[2],len=+process.argv[3]||2000;
for(const s of ch[n-1]){const o=all[s];console.log(`## ${s}\nCURRENT TITLE (must change): ${o.title}\nHOOK: ${o.hook}\nDESC: ${o.desc}\nBODY: ${o.body.replace(/\n+/g,' ').slice(0,len)}\n`)}
