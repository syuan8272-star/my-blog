const fs=require('fs');let out=[];
const P=fs.existsSync('t29-patch.cjs')?require('./t29-patch.cjs'):{};
for(let i=1;fs.existsSync(`t29-b${i}.cjs`);i++)for(const b of require(`./t29-b${i}.cjs`)){
 let cs=b.concepts.map(([t,p,e,x])=>({t,p,e,x}));
 const pb=P[b.slug]||{};
 for(const [k,v] of Object.entries(pb)){
  if(k==='_drop'){cs=cs.filter(c=>!v.includes(c.t));}
  else if(k==='_add'){cs.push(...v);}
  else if(k==='_hook'||k==='_desc'||k==='_take'){}
  else{const c=cs.find(c=>c.t===k);if(!c)throw new Error(b.slug+' '+k);Object.assign(c,v);}
 }
 if(pb._hook)b.hook=pb._hook;if(pb._desc)b.desc=pb._desc;if(pb._take)b.takeaways=pb._take;
 out.push(JSON.stringify({slug:b.slug,short:b.short,author:b.author,hook:b.hook,desc:b.desc,concepts:cs,takeaways:b.takeaways}));}
fs.writeFileSync('t-29.new.jsonl',out.join('\n')+'\n');
