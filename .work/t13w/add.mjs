import fs from 'fs';
const W='/Users/syuan8272/Desktop/my-blog/.work';
const old=fs.readFileSync(W+'/bk-old/t-13.jsonl','utf8').trim().split('\n').map(l=>JSON.parse(l));
const mod=await import('./'+process.argv[2]);
let out='';
for(const b of mod.default){
  const o=old.find(x=>x.slug===b.slug); if(!o){console.log('bad slug',b.slug);process.exit(1)}
  out+=JSON.stringify({slug:o.slug,short:o.short,author:o.author,hook:b.hook,desc:b.desc,concepts:b.c.map(([t,p,e,x])=>({t,p,e,x})),takeaways:b.tk})+'\n';
}
fs.appendFileSync(W+'/t-13.new.jsonl',out);
