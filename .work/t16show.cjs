const L=require("fs").readFileSync(".work/bk-old/t-16.jsonl","utf8").trim().split("\n").map(JSON.parse);
const [a,b]=process.argv.slice(2).map(Number);
for(let i=a;i<b;i++){const o=L[i];console.log("#"+i,o.slug,"|",o.author,"\nH:",o.hook,"\nD:",o.desc);o.concepts.forEach(c=>console.log(" -",c.t,"::",(c.e||c.p||"").slice(0,200)));}
