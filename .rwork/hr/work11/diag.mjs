import fs from 'node:fs';
const wc=s=>s.trim().split(/\s+/).length;
for(const l of fs.readFileSync('.rwork/hr/r11.jsonl','utf8').split('\n').filter(Boolean)){const c=JSON.parse(l);let n=0,lg=[];c.slides.forEach((s,k)=>{for(const se of s.x.split(/(?<=[.!?])\s+/)){n++;if(wc(se)>18)lg.push(`#${k+1}(${wc(se)}) ${se.slice(0,50)}...`)}});if(lg.length/n>0.15||lg.some(x=>+x.match(/\((\d+)\)/)[1]>24))console.log(c.slug,lg.length+'/'+n,'allow',Math.floor(n*.15),'\n  '+lg.join('\n  '))}
