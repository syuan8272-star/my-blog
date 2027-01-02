import fs from 'fs';const wc=s=>s.trim().split(/\s+/).length;
const want=process.argv.slice(2);
for(const l of fs.readFileSync('.rwork/hr/r12.jsonl','utf8').split('\n').filter(Boolean)){const o=JSON.parse(l);
if(!want.some(w=>o.slug.includes(w)))continue;let all=0,out=[];o.slides.forEach((s,i)=>{for(const se of s.x.split(/(?<=[.!?])\s+/)){all++;if(wc(se)>18)out.push(`${i+1} [${wc(se)}] ${se}`)}});
console.log('##',o.slug,out.length,all,'max',Math.floor(all*.15));out.forEach(x=>console.log(x))}
