import fs from "fs";
const old=fs.readFileSync(".work/bk-old/t-09.jsonl","utf8").trim().split("\n").map(JSON.parse);
export function B(i,hook,desc,cs,takeaways){
 const o=old[i];
 const rec={slug:o.slug,short:o.short,author:o.author,hook:hook??o.hook,desc:desc??o.desc,concepts:cs.map(([t,p,e,x])=>({t,p,e,x})),takeaways};
 fs.appendFileSync(".work/t-09.new.jsonl",JSON.stringify(rec)+"\n");
}
