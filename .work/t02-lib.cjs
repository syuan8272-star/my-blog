const fs=require("fs");
const old=fs.readFileSync(".work/bk-old/t-02.jsonl","utf8").trim().split("\n").map(x=>JSON.parse(x));
module.exports=function B(i,hook,desc,cs,takeaways){
  const o=old[i];
  const line={slug:o.slug,short:o.short,author:o.author,hook:hook||o.hook,desc:desc||o.desc,
    concepts:cs.map(([t,p,e,x])=>({t,p,e,x})),takeaways};
  fs.appendFileSync(".work/t-02.new.jsonl",JSON.stringify(line)+"\n");
};
