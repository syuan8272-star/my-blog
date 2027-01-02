import fs from 'fs';
let pad={};try{pad=JSON.parse(fs.readFileSync('/Users/syuan8272/Desktop/my-blog/.work/pad15.json','utf8'))}catch{}
export const out=(arr)=>{for(const b of arr){const o={slug:b.slug,short:b.short,author:b.author,hook:b.hook,desc:b.desc,concepts:b.c.map(([t,p,e,x])=>{const f={t,p,e,x};for(const k of ['p','e','x']){const a=pad[b.slug+'|'+t+'|'+k];if(a)f[k]+=a}return f}),takeaways:b.tk};fs.appendFileSync('/Users/syuan8272/Desktop/my-blog/.work/t-15.new.jsonl',JSON.stringify(o)+'\n')}};
