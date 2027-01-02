const fs=require("fs");
const old=Object.fromEntries(fs.readFileSync("bk-old/t-16.jsonl","utf8").trim().split("\n").map(l=>{const o=JSON.parse(l);return[o.slug,o]}));
let out=[],cur=null;
for(const f of fs.readdirSync("t16").filter(x=>x.endsWith(".txt")).sort()){
 for(const ln of fs.readFileSync("t16/"+f,"utf8").split("\n")){
  if(!ln.trim())continue; const p=ln.split("|").map(s=>s.trim());
  if(p[0]=="B"){const o=old[p[1]]; if(!o)throw new Error("slug "+p[1]); cur={slug:o.slug,short:o.short,author:o.author,hook:p[2],desc:p[3],concepts:[],takeaways:[]};out.push(cur);}
  else if(p[0]=="C"){if(p.length!=5)throw new Error("C fields "+ln.slice(0,50)); cur.concepts.push({t:p[1],p:p[2],e:p[3],x:p[4]});}
  else if(p[0]=="T"){if(p.length!=2)throw new Error("T "+ln.slice(0,50)); cur.takeaways.push(p[1]);}
  else throw new Error("line "+ln.slice(0,50));
 }}
fs.writeFileSync("t-16.new.jsonl",out.map(o=>JSON.stringify(o)).join("\n")+"\n");console.log(out.length);
