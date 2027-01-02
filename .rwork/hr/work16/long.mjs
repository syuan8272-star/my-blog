import fs from 'fs';
for(const l of fs.readFileSync('.rwork/hr/r16.jsonl','utf8').split('\n').filter(Boolean)){const c=JSON.parse(l);c.slides.forEach((s,k)=>{for(const se of s.x.split(/(?<=[.!?])\s+/)){const n=se.trim().split(/\s+/).length;if(n>18)console.log(c.slug.slice(4)+'#'+(k+1),n,se)}})}
