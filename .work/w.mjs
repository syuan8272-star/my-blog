import fs from 'fs';
export const out=(arr)=>{for(const b of arr){const o={slug:b.slug,short:b.short,author:b.author,hook:b.hook,desc:b.desc,concepts:b.c.map(([t,p,e,x])=>({t,p,e,x})),takeaways:b.tk};fs.appendFileSync('/Users/syuan8272/Desktop/my-blog/.work/t-03.new.jsonl',JSON.stringify(o)+'\n')}};
