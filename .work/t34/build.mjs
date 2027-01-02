// wraps hand-written entries (t34/bN.mjs) into JSONL, reusing hook/desc from old file unless overridden
import fs from 'node:fs';
const old = Object.fromEntries(fs.readFileSync('bk-old/t-34.jsonl','utf8').trim().split('\n').map(l=>{const o=JSON.parse(l);return [o.slug,o]}));
const out=[];
for (const f of fs.readdirSync('t34').filter(f=>/^b\d+\.mjs$/.test(f)).sort((a,b)=>parseInt(a.slice(1))-parseInt(b.slice(1)))) {
  const {default:B}=await import('./'+f);
  for (const [slug,c,tk,hook,desc] of B){const o=old[slug];out.push(JSON.stringify({slug,short:o.short,author:o.author,hook:hook||o.hook,desc:desc||o.desc,concepts:c.map(([t,p,e,x])=>({t,p,e,x})),takeaways:tk}));}
}
fs.writeFileSync('t-34.new.jsonl',out.join('\n')+'\n');
