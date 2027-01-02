const fs=require("fs");const F=".work/t-02.new.jsonl";
const rows=fs.readFileSync(F,"utf8").trim().split("\n").map(x=>JSON.parse(x));
for(const r of rows)for(const c of r.concepts)for(const f of "pex"){
 const s=c[f].split(/(?<=[.;])\s+/);const out=[];
 for(const q of s){const k=q.slice(0,22);const i=out.findIndex(o=>o.slice(0,22)===k);if(i>=0)out.splice(i,1);out.push(q)}
 if(out.length!==s.length){c[f]=out.join(" ");console.log("dd",r.slug,"|",c.t,"|",f,c[f].length)}}
fs.writeFileSync(F,rows.map(r=>JSON.stringify(r)).join("\n")+"\n")
