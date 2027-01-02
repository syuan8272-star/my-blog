import { readFileSync } from 'node:fs';
const o=readFileSync('.rwork/hr/r19.jsonl','utf8').split('\n').filter(Boolean).map(JSON.parse);
const only=process.argv[2];
for(const c of o){ if(only&&!c.slug.includes(only))continue; c.slides.forEach((s,k)=>{for(const se of s.x.split(/(?<=[.!?])\s+/)){const n=se.trim().split(/\s+/).length; if(n>18)console.log(c.slug.slice(4)+'#'+(k+1),n,'|',se)}})}
