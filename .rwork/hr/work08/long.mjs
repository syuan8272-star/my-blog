import {readFileSync} from 'node:fs';
for(const l of readFileSync('.rwork/hr/r08.jsonl','utf8').split('\n').filter(Boolean)){const c=JSON.parse(l);let n=0,k=0;const o=[];
c.slides.forEach((s,i)=>s.x.split(/(?<=[.!?])\s+/).forEach(se=>{n++;const w=se.trim().split(/\s+/).length;if(w>18){k++;o.push(`  #${i+1} (${w}) ${se}`)}}));
if(k/n>0.12||o.some(x=>/\((2[5-9])\)/.test(x)))console.log(c.slug,k+'/'+n+'\n'+o.join('\n'))}
