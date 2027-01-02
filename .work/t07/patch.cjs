const fs=require("fs");const f=process.argv[2];let s=fs.readFileSync(f,"utf8");
for(const [a,b] of JSON.parse(fs.readFileSync(0,"utf8"))){const n=s.split(a).length-1;if(n!==1){console.log("MISS/MULTI",n,a.slice(0,50));continue;}s=s.replace(a,()=>b);}
fs.writeFileSync(f,s);
