const fs=require("fs"),W=__dirname+"/..";
const old=Object.fromEntries(fs.readFileSync(W+"/bk-old/t-10.jsonl","utf8").trim().split("\n").map(l=>{const o=JSON.parse(l);return [o.slug,o]}));
const all=[];for(const f of fs.readdirSync(__dirname).filter(f=>/^p\d+\.js$/.test(f)).sort((a,b)=>a.slice(1,-3)-b.slice(1,-3)))all.push(...require(__dirname+"/"+f));
const out=all.map(b=>{const o=old[b.slug];if(!o)throw new Error("slug "+b.slug);return JSON.stringify({slug:b.slug,short:o.short,author:o.author,hook:b.hook,desc:b.desc,concepts:b.c.map(([t,p,e,x])=>({t,p,e,x})),takeaways:b.tk})}).join("\n")+"\n";
fs.writeFileSync(W+"/t-10.new.jsonl",out);console.log(all.length,"books");
