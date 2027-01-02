import {readFileSync} from 'node:fs';
const wc=s=>s.trim().split(/\s+/).length;
for(const l of readFileSync('.rwork/hr/r10.jsonl','utf8').split('\n').filter(Boolean)){const c=JSON.parse(l);if(!c.slides.length)continue;let n=0,L=0;const S=c.slides;
S.forEach((s,k)=>{const w=wc(s.x);if(w<(k==S.length-1?60:45)||w>95||s.x.length>620)console.log('LEN',c.slug,k+1,w,s.x.length);for(const se of s.x.split(/(?<=[.!?])\s+/)){n++;const m=wc(se);if(m>18){L++;console.log(' long',c.slug,k+1,m,se.slice(0,50))}}});
if(L/n>.15||S.length<5)console.log('RATIO FAIL',c.slug,L,n)}
