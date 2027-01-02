import fs from 'node:fs';
import {a} from './src.mjs'; import * as s2 from './src2.mjs'; import * as s3 from './src3.mjs'; import * as s4 from './src4.mjs'; import * as s5 from './src5.mjs';
const drop=new Set(fs.readFileSync('.rwork/pl/work20/drop.txt','utf8').split('\n').filter(Boolean));
const all=[...a,...s2.more,...s3.more,...s4.more,...s5.more].filter(p=>!drop.has(p[0]));
for(const p of all){for(const o of [s2.ov[p[0]],s3.ov[p[0]],s4.ov[p[0]]])if(o)for(const[k,v]of Object.entries(o))p[5][k-1][1]=v;
 if(s4.t[p[0]])for(const[k,v]of Object.entries(s4.t[p[0]]))p[5][k-1][0]=v; if(s3.hook[p[0]])p[3]=s3.hook[p[0]]; if(s3.q[p[0]])s3.q[p[0]].forEach((v,i)=>p[5][i][2]=v);}
fs.writeFileSync('.rwork/pl/p20.jsonl',all.map(([s,n,c,h,w,sl])=>JSON.stringify({slug:'p20-'+s,name:n,country:c,hook:h,wiki:w,slides:sl.map(([t,x,q])=>({t,x,q}))})).join('\n')+'\n');
console.log(all.length);
