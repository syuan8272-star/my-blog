import fs from "fs";
const l=fs.readFileSync(".work/bk-old/t-28.jsonl","utf8").trim().split("\n").map(JSON.parse);
const [a,b]=process.argv.slice(2).map(Number);
l.slice(a,b).forEach((x,i)=>{console.log(a+i,x.slug);console.log("H:",x.hook);console.log("D:",x.desc);console.log("C:",x.concepts.map(c=>c.t).join(" / "));console.log("T:",x.takeaways.join(" | "))});
