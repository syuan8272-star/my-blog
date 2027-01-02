import d from './d.mjs'; import {R,H} from './r.mjs'; import {U} from './u.mjs'; import fs from 'node:fs';
const out=d.map(([s,name,country,hook,wiki,sl])=>JSON.stringify({slug:'p15-'+s,name,country,hook:H[s]||hook,wiki,slides:sl.map(([t,q,x],i)=>{x=R[s+'#'+(i+1)]||U[s+'#'+(i+1)]||x;if(!x)console.log('MISSING',s,i+1);return {t,x,q}})}));
fs.writeFileSync('../p15.jsonl',out.join('\n')+'\n');
