import fs from 'fs';
const out=[];
for (const f of fs.readdirSync('.').filter(f=>/^[a-z]\.mjs$/.test(f)).sort()){
  const a=(await import('./'+f)).default;
  for(const [slug,name,thing,wiki,sl] of a) out.push(JSON.stringify({slug,name,thing,wiki,slides:sl.map(([t,x,q])=>({t,x,q}))}));
}
fs.writeFileSync('../h03.jsonl',out.join('\n')+'\n');
console.log(out.length);
