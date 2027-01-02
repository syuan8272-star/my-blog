const l=require("fs").readFileSync(".work/bk-old/t-02.jsonl","utf8").trim().split("\n");
const [a,b]=process.argv.slice(2).map(Number);
for(let i=a;i<b;i++){const o=JSON.parse(l[i]);console.log("##",i,o.slug,"\nH:",o.hook,"\nD:",o.desc);o.concepts.forEach(c=>console.log(" -",c.t,"|",(c.p||"").slice(0,110),"|E:",(c.e||"").slice(0,170)));console.log("T:",o.takeaways.join(" / ").slice(0,300))}
