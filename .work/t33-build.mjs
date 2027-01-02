import fs from 'node:fs';
const old = Object.fromEntries(fs.readFileSync('bk-old/t-33.jsonl','utf8').trim().split('\n').map(l=>{const o=JSON.parse(l);return [o.slug,o]}));
const order = Object.keys(old);
const all = {};
for (const f of fs.readdirSync('.').filter(f=>/^t33-b\d+\.mjs$/.test(f)).sort()) {
  for (const b of (await import('./'+f)).default) all[b.s]=b;
}
const out=[];
for (const s of order) { const b=all[s]; if(!b) continue; const o=old[s];
  out.push(JSON.stringify({slug:s,short:o.short,author:o.author,hook:b.hook,desc:b.desc,concepts:b.c.map(([t,p,e,x])=>({t,p,e,x})),takeaways:b.k})); }
fs.writeFileSync('t-33.new.jsonl', out.join('\n')+'\n');
console.log(out.length+' books');
