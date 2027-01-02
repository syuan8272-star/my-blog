import fs from 'node:fs';
const d='src/data/stories/';const T={};for(let i=1;i<=19;i++)Object.assign(T,JSON.parse(fs.readFileSync(`.cwork/titles2/t${i}.json`,'utf8')));
const words='one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand'.split(' ');
const out=[];
for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.jsonl')))for(const l of fs.readFileSync(d+f,'utf8').split('\n').filter(Boolean)){const o=JSON.parse(l);const t=T[o.slug];if(!t)continue;
 const body=(o.body+' '+o.desc+' '+o.hook).toLowerCase().replace(/,(?=\d)/g,'');
 const nums=(t.replace(/,(?=\d)/g,'').match(/\d[\d.]*/g)||[]);
 const miss=nums.filter(n=>!body.includes(n.replace(/\.$/,'')));
 const inBody=(o.body).toLowerCase().replace(/,(?=\d)/g,'');
 const notBody=nums.filter(n=>!inBody.includes(n.replace(/\.$/,'')));
 const sup=(t.match(/\b(only|first|last|most|worst|deadliest|greatest|largest|smallest|youngest|oldest|never)\b/gi)||[]).map(x=>x.toLowerCase());
 if(miss.length)out.push(`NUM-NOWHERE ${o.slug} | ${t} | ${miss}`);
 else if(notBody.length)out.push(`NUM-NOTINBODY ${o.slug} | ${t} | ${notBody}`);
 for(const s of sup)if(!inBody.includes(s)&&!inBody.includes(s==='only'?'sole':s))out.push(`SUPER ${o.slug} | ${t} | ${s}`);
}
console.log(out.length);fs.writeFileSync('.cwork/verify2.txt',out.join('\n'));
