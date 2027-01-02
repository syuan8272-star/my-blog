import {A} from './data.mjs'; import {app,fix,fifth,extra} from './patch.mjs'; import {drop,app2,more} from './more.mjs'; import fs from 'fs';
const rows=A.filter(r=>!drop.includes(r[0])).concat(extra,more);
const out=rows.map(([s,name,country,hook,wiki,sl])=>{
 const f=fix[s]||{};
 const slides=sl.map(([t,x,q],i)=>{const k=s+'#'+(i+1);const g=fix[k]||{};return {t:g.t||t,x:(g.x||x)+(app[k]||'')+(app2[k]||''),q};});
 if(fifth[s]&&slides.length<5){const [t,x,q]=fifth[s];const k=s+'#5';slides.push({t,x:x+(app2[k]||''),q});}
 return JSON.stringify({slug:'p12-'+s,name,country:f.c||country,hook:f.h||hook,wiki,slides});});
console.log(out.length);
fs.writeFileSync('.rwork/pl/p12.jsonl',out.join('\n')+'\n');
