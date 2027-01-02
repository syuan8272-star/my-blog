const fs=require('fs');const f='t-01.new.jsonl';
const L=fs.readFileSync(f,'utf8').trim().split('\n').map(l=>JSON.parse(l));let n=0;
for(const b of L)for(const c of b.concepts)for(const k of ['e','x']){
 const s=c[k].match(/[^.!?]+[.!?]+['"]?\s*/g)||[c[k]];
 const out=[];for(const t of s){const i=out.findIndex(o=>o.trim().slice(0,22)===t.trim().slice(0,22));if(i>=0){out.splice(i,1);n++;}out.push(t);}
 c[k]=out.join('').trim();}
fs.writeFileSync(f,L.map(x=>JSON.stringify(x)).join('\n')+'\n');console.log('removed',n);
