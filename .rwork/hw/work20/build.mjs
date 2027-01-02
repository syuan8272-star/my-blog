import fs from 'fs';
let out=[];
for (const f of fs.readdirSync('.').filter(f=>/^b\d\.mjs$/.test(f)).sort()) {
  const m=(await import('./'+f)).default;
  for (const [slug,name,thing,wiki,sl] of m) out.push(JSON.stringify({slug,name,thing,wiki,slides:sl.map(([t,x,q])=>({t,x,q}))}));
}
fs.writeFileSync('../h20.jsonl',out.join('\n')+'\n');
console.log(out.length);
