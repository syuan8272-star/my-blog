import {readFileSync} from 'node:fs';
const o=readFileSync('.rwork/hr/r02.jsonl','utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
const wc=s=>s.trim().split(/\s+/).length;
for(const c of o){let n=0,l=0;const L=[];c.slides.forEach((s,k)=>{for(const se of s.x.split(/(?<=[.!?])\s+/)){n++;if(wc(se)>18){l++;L.push(`  #${k+1} (${wc(se)}) ${se}`)}}});
 if(l/n>0.15||L.some(x=>/\((2[5-9]|[3-9]\d)\)/.test(x)))console.log(`${c.slug} ${l}/${n} need<=${Math.floor(n*0.15)}\n`+L.join('\n'))}
