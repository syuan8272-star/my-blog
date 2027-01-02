import fs from 'node:fs';
const d='src/data/stories/';const q=JSON.parse(process.argv[2]);
for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.jsonl')))for(const l of fs.readFileSync(d+f,'utf8').split('\n').filter(Boolean)){const o=JSON.parse(l);const k=q[o.slug];if(!k)continue;
 const t=(o.body+' || '+o.desc+' || '+o.hook).replace(/\n+/g,' ');console.log('##',o.slug);
 for(const w of k){const r=new RegExp(w,'i');const m=r.exec(t);console.log('  ['+w+']',m?t.slice(Math.max(0,m.index-70),m.index+90):'NOT FOUND');}}
