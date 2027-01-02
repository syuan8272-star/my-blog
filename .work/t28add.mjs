import fs from "fs";
// usage: node t28add.mjs batchfile ; batchfile default-exports array of [slug,hook,desc,[[t,p,e,x]...],[takeaways]]
const old=Object.fromEntries(fs.readFileSync(".work/bk-old/t-28.jsonl","utf8").trim().split("\n").map(JSON.parse).map(b=>[b.slug,b]));
const m=await import("./"+process.argv[2].replace(/^\.work\//,""));
let out="";const ext=fs.existsSync(".work/t28ext.json")?JSON.parse(fs.readFileSync(".work/t28ext.json","utf8")):{};
for(const [slug,hook,desc,cs,tk] of m.default){const o=old[slug];if(!o)throw new Error("bad slug "+slug);
 out+=JSON.stringify({slug,short:o.short,author:o.author,hook,desc,concepts:cs.map(([t,p,e,x])=>({t,p:p+(ext[slug+"|"+t+"|p"]||""),e:e+(ext[slug+"|"+t+"|e"]||""),x:x+(ext[slug+"|"+t+"|x"]||"")})),takeaways:tk})+"\n";}
fs.appendFileSync(".work/t-28.new.jsonl",out);
