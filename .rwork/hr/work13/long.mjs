import fs from 'node:fs';
const wc=s=>s.trim().split(/\s+/).length;
for(const l of fs.readFileSync('.rwork/hr/r13.jsonl','utf8').trim().split('\n')){const c=JSON.parse(l);let n=0,L=0;const o=[];c.slides.forEach((s,k)=>{for(const se of s.x.split(/(?<=[.!?])\s+/)){n++;const w=wc(se);if(w>18){L++;o.push(`  #${k+1} (${w}) ${se}`)}}});if(o.length&&(L/n>.15||o.some(x=>/\((2[5-9]|[3-9]\d)\)/.test(x)||/\(2[5-9]\)/.test(x))))console.log(c.slug,L,n,'\n'+o.join('\n'))}
