import {readdirSync,writeFileSync} from 'node:fs';
const d='.rwork/hw/work01/';let out=[];
for(const f of readdirSync(d).filter(f=>/^b\d\.mjs$/.test(f)).sort()){for(const [slug,name,thing,wiki,sl] of (await import('./'+f)).default)out.push(JSON.stringify({slug,name,thing,wiki,slides:sl.map(([t,x,q])=>({t,x,q}))}));}
writeFileSync('.rwork/hw/h01.jsonl',out.join('\n')+'\n');
