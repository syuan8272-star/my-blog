import fs from 'fs';
const files=fs.readdirSync('.work').filter(f=>/^t20b\d+\.mjs$/.test(f)).sort();
let out='';
for(const f of files){const m=await import('./'+f);for(const o of m.default){const c=o.concepts.map(([t,p,e,x])=>({t,p,e,x}));
out+=JSON.stringify({slug:o.slug,short:o.short,author:o.author,hook:o.hook,desc:o.desc,concepts:c,takeaways:o.takeaways})+'\n';}}
fs.writeFileSync('.work/t-20.new.jsonl',out);
