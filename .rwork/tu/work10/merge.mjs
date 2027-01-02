import fs from 'fs';import {execSync} from 'child_process';
const f='.rwork/tu/u10.jsonl';
const bad=['What colour is the middle stripe','What is the name of Mars','What are the three small bones','What is the boundary','Which space agency','What colour is the black box','What colour is Mars','How many hours do you need','How many time zones','What colour is the Moon','What do we call the time it takes','How many pence are in a shilling','What is the result of 0','What colour is a giraffe','Which colour is linked','How many colours are on a standard','What is the colour of a giraffe','What is the hour hand','Which is a unit','What do we call a bank','What shape has three','How many taste','What is the name of the telescope','Which organ is protected','How many litres','How many vertebrae','Which sense is mainly','What is the body','What do red blood','How many wheels','How many legs do two','What is the normal human body temperature in Fahrenheit','Which is the smallest prime number greater'];
const pool=fs.readFileSync('.rwork/tu/work10/pool.txt','utf8').trim().split('\n').map(l=>{const p=l.split('|');return {q:p[0],a:p.slice(1)}}).filter(x=>!bad.some(b=>x.q.startsWith(b)));
let rows=fs.readFileSync(f,'utf8').trim().split('\n').map(JSON.parse);
let mc=rows.filter(r=>r.a),tf=rows.filter(r=>!r.a);
const seen=new Set(mc.map(r=>r.q));
for(const p of pool) if(!seen.has(p.q)){mc.push(p);seen.add(p.q)}
const write=()=>fs.writeFileSync(f,[...mc,...tf].map(x=>JSON.stringify(x)).join('\n')+'\n');
for(let i=0;i<20;i++){
  write();
  let out='';try{out=execSync('node .rwork/check-tu.mjs 10',{encoding:'utf8'})}catch(e){out=(e.stdout||'')+(e.stderr||'')}
  const bads=new Set([...out.matchAll(/line (\d+): duplicate/g)].map(m=>+m[1]-1));
  console.log(i,bads.size,mc.length);
  if(!bads.size)break;
  mc=mc.filter((_,j)=>!bads.has(j)); // tf lines are after mc, indices < mc.length only valid for mc
}
mc=mc.slice(0,140);write();
console.log(execSync('node .rwork/check-tu.mjs 10 2>&1 || true',{encoding:'utf8'}));
