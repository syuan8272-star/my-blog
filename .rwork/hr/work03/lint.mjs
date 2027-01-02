import {readFileSync} from 'node:fs';
for(const l of readFileSync(process.argv[2],'utf8').split('\n').filter(Boolean)){const o=JSON.parse(l);o.slides.forEach((s,k)=>{for(const se of s.x.split(/(?<=[.!?])\s+/)){const n=se.trim().split(/\s+/).length;if(n>18)console.log(o.slug.slice(4)+(k+1)+" "+n+" "+se.split(" ").slice(0,7).join(" "))}})}
