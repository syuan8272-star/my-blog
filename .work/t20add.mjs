import fs from 'fs';
const m=await import(process.argv[2]);
for(const o of m.default){const c=o.concepts.map(([t,p,e,x])=>({t,p,e,x}));
fs.appendFileSync('.work/t-20.new.jsonl',JSON.stringify({slug:o.slug,short:o.short,author:o.author,hook:o.hook,desc:o.desc,concepts:c,takeaways:o.takeaways})+'\n');}
