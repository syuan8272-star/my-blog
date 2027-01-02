import fs from 'fs';
const L=fs.readFileSync('/Users/syuan8272/Desktop/my-blog/.work/t-13.new.jsonl','utf8').trim().split('\n').map(l=>JSON.parse(l));
const R={p:[60,170],e:[190,340],x:[150,300]};const out=[];
L.forEach(b=>b.concepts.forEach((c,i)=>{for(const f of 'pex'){const n=c[f].length;if(n<R[f][0]||n>R[f][1])out.push(b.slug.slice(0,12)+' '+i+f+' '+n)}if(c.p.length+c.e.length+c.x.length>700)out.push(b.slug+' '+i+' SUM')}));
console.log(out.join('; '));
