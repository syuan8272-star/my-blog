const DROP=["Feeling the inner body","Breaking old agreements","Empathy","The immune system's balance"];
import fs from "fs";
let out=[];
for(const f of fs.readdirSync("t35").filter(x=>/^b\d+\.mjs$/.test(x)).sort((a,b)=>parseInt(a.slice(1))-parseInt(b.slice(1)))){
 for(const b of (await import("./"+f)).default){
  out.push(JSON.stringify({slug:b.slug,short:b.short,author:b.author,hook:b.hook,desc:b.desc,concepts:b.concepts.filter(c=>!DROP.includes(c[0])).map(([t,p,e,x])=>({t,p,e,x})),takeaways:b.takeaways}));
 }}
fs.writeFileSync("t-35.new.jsonl",out.join("\n")+"\n");
