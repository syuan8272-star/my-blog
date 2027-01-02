import { readFileSync } from 'node:fs';
const wc=(s)=>s.trim().split(/\s+/).length;
for (const l of readFileSync('.rwork/hr/r18.jsonl','utf8').split('\n').filter(Boolean)) { const c=JSON.parse(l); if(process.argv[2]&&!c.slug.includes(process.argv[2]))continue;
 c.slides.forEach((s,k)=>{ for(const se of s.x.split(/(?<=[.!?])\s+/)) if(wc(se)>18) console.log(c.slug+'#'+(k+1),wc(se),se.slice(0,90)); }); }
