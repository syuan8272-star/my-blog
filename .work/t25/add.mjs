import fs from 'node:fs';
const old=fs.readFileSync('.work/bk-old/t-25.jsonl','utf8').trim().split('\n').map(JSON.parse);
const src=process.argv[2];
const books=(await import('./'+src)).default;
let out='';
for(const b of books){
  const o=old.find(x=>x.slug===b.slug); if(!o) throw new Error('slug '+b.slug);
  out+=JSON.stringify({slug:o.slug,short:o.short,author:o.author,hook:b.hook??o.hook,desc:b.desc??o.desc,
    concepts:b.c.map(([t,p,e,x])=>({t,p,e,x})),takeaways:b.k})+'\n';
}
fs.appendFileSync('.work/t-25.new.jsonl',out);
