import fs from 'node:fs';
for(const l of fs.readFileSync('.rwork/hr/r15.jsonl','utf8').split('\n').filter(Boolean)){const c=JSON.parse(l);let n=0,lg=0;for(const s of c.slides)for(const se of s.x.split(/(?<=[.!?])\s+/)){n++;const w=se.trim().split(/\s+/).length;if(w>18){lg++;console.log(c.slug,w,se)}}}
