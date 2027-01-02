import {readFileSync} from 'node:fs';
const o=readFileSync('.rwork/hr/r17.jsonl','utf8').split('\n').filter(Boolean).map(JSON.parse);
for(const c of o){let n=0,l=0;const L=[];c.slides.forEach((s,k)=>{for(const se of s.x.split(/(?<=[.!?])\s+/)){n++;const w=se.trim().split(/\s+/).length;if(w>18){l++;L.push(`#${k+1}(${w}) ${se}`)}}});if(l/n>0.12||L.some(x=>+x.match(/\((\d+)/)[1]>24))console.log(c.slug,l+'/'+n+'\n  '+L.join('\n  '))}
