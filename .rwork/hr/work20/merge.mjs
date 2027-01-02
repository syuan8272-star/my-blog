import fs from 'node:fs';
const d='.rwork/hr/work20/';let S={};
for(const f of fs.readdirSync(d).filter(f=>/^[a-y]\.json$/.test(f)))Object.assign(S,JSON.parse(fs.readFileSync(d+f,'utf8')));
if(fs.existsSync(d+'z.json')){const Z=JSON.parse(fs.readFileSync(d+'z.json','utf8'));for(const k in Z){const[sl,i]=k.split('#');S[sl][i-1][1]=Z[k];}}
const old=fs.readFileSync('src/data/how/h20.jsonl','utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
fs.writeFileSync('.rwork/hr/r20.jsonl',old.map(o=>JSON.stringify({slug:o.slug,name:o.name,thing:o.thing,wiki:o.wiki,slides:(S[o.slug]||[]).map(([t,x])=>({t,x}))})).join('\n')+'\n');
console.log(Object.keys(S).length+' cards merged');
