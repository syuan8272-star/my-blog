const fs=require("fs"),path=require("path");
const R=path.resolve(__dirname,"..");
const old=fs.readFileSync(R+"/bk-old/t-07.jsonl","utf8").trim().split("\n").map(l=>JSON.parse(l));
const mine={};
for(const f of fs.readdirSync(__dirname).filter(f=>/^b\d+\.cjs$/.test(f)))for(const b of require("./"+f))mine[b.slug]=b;
const out=[];
for(const o of old){const b=mine[o.slug];if(!b)continue;
out.push(JSON.stringify({slug:o.slug,short:o.short,author:o.author,hook:b.hook,desc:b.desc,concepts:b.c.map(([t,p,e,x])=>({t,p,e,x})),takeaways:b.tk}));}
fs.writeFileSync(R+"/t-07.new.jsonl",out.join("\n")+"\n");
console.log(out.length+" written");
