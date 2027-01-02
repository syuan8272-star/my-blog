import fs from "fs";
const D="/Users/syuan8272/Desktop/my-blog/.work/";
const OUT=D+"t-11.new.jsonl";
const old=fs.readFileSync(D+"bk-old/t-11.jsonl","utf8").trim().split("\n").map(JSON.parse);
export function B(slug,hook,desc,cs,takeaways){
  const o=old.find(b=>b.slug===slug); if(!o) throw new Error("no "+slug);
  const concepts=cs.map(([t,p,e,x])=>({t,p,e,x}));
  fs.appendFileSync(OUT,JSON.stringify({slug,short:o.short,author:o.author,hook,desc,concepts,takeaways})+"\n");
}
