import fs from 'node:fs';
for(const l of fs.readFileSync('.rwork/hr/r01.jsonl','utf8').split('\n').filter(Boolean)){const c=JSON.parse(l);const all=c.slides.flatMap(s=>s.x.split(/(?<=[.!?])\s+/));const lg=all.filter(x=>x.split(/\s+/).length>18);if(lg.length/all.length>0.12)console.log(c.slug,lg.length+'/'+all.length,'\n  '+lg.join('\n  '));}
