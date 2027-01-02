import fs from 'fs';
const old=fs.readFileSync('.work/bk-old/t-24.jsonl','utf8').trim().split('\n').map(JSON.parse);
const by=Object.fromEntries(old.map(b=>[b.slug,b]));
const out=[];
for(const f of fs.readdirSync('.work/t24').filter(f=>/^p\d+\.mjs$/.test(f)).sort()){
 const m=await import('./'+f);
 for(const [slug,hook,desc,cs,tk] of m.default){
  const o=by[slug]; if(!o) throw new Error('bad slug '+slug);
  out.push({slug,short:o.short,author:o.author,hook,desc,concepts:cs.map(([t,p,e,x])=>({t,p,e,x})),takeaways:tk});
 }
}
const fx=fs.existsSync('.work/t24/fixes.json')?JSON.parse(fs.readFileSync('.work/t24/fixes.json','utf8')):{};
for(const o of out)for(const c of o.concepts)for(const f of ['p','e','x']){const k=o.slug+'|'+c.t+'|'+f;if(fx[k]){c[f]=fx[k];fx[k]=null}}
const order=old.map(b=>b.slug);
out.sort((a,b)=>order.indexOf(a.slug)-order.indexOf(b.slug));
fs.writeFileSync('.work/t-24.new.jsonl',out.map(o=>JSON.stringify(o)).join('\n')+'\n');
console.log(out.length);
