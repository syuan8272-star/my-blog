import fs from 'fs';
// usage: node t22w.mjs batchfile ; batchfile exports default array
const b=(await import('file://'+process.argv[2]+'?'+Date.now())).default;
const out='/Users/syuan8272/Desktop/my-blog/.work/t-22.new.jsonl';
for(const o of b){
 const c=o.c.map(([t,p,e,x])=>({t,p,e,x}));
 fs.appendFileSync(out,JSON.stringify({slug:o.slug,short:o.short,author:o.author,hook:o.hook,desc:o.desc,concepts:c,takeaways:o.tk})+'\n');
}
