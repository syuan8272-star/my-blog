// usage: node t02-ap.cjs patchfile ; patchfile exports [[slug,title,field,text,mode]] mode "a"=append (default) "r"=replace
const fs=require("fs");
const F=".work/t-02.new.jsonl";
const rows=fs.readFileSync(F,"utf8").trim().split("\n").map(x=>JSON.parse(x));
const P=require(require("path").resolve(process.argv[2]));
for(const [s,t,f,txt,m] of P){const r=rows.find(r=>r.slug===s);if(!r)throw s;const c=r.concepts.find(c=>c.t===t);if(!c)throw s+t;
 c[f]=(m==="r"||f==="p!")?txt:c[f]+" "+txt; if(f==="p!"){c.p=txt;delete c["p!"]}}
fs.writeFileSync(F,rows.map(r=>JSON.stringify(r)).join("\n")+"\n");
