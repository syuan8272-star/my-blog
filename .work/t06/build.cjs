const fs=require('fs'),path=require('path');
const old=fs.readFileSync('.work/bk-old/t-06.jsonl','utf8').trim().split('\n').map(JSON.parse);
const by={};old.forEach(o=>by[o.slug]=o);
let all=[];
for(const f of fs.readdirSync('.work/t06').filter(f=>/^b\d+\.cjs$/.test(f)).sort())all=all.concat(require('./'+f));
const P=fs.existsSync("/Users/syuan8272/Desktop/my-blog/.work/t06/patch.cjs")?require("./patch.cjs"):[];all.forEach(a=>a[3].forEach(c=>P.forEach(([t,f,add])=>{if(c[0]!==t)return;const i={p:1,e:2,x:3}[f.toLowerCase()];if(f===f.toUpperCase())c[i]=add;else c[i]+=" "+add})));
const out=old.filter(o=>all.some(a=>a[0]===o.slug)).map(o=>{const a=all.find(a=>a[0]===o.slug);
return JSON.stringify({slug:o.slug,short:o.short,author:o.author,hook:a[1],desc:a[2],concepts:a[3].map(c=>({t:c[0],p:c[1],e:c[2],x:c[3]})),takeaways:a[4]})});
fs.writeFileSync('.work/t-06.new.jsonl',out.join('\n')+'\n');console.log(out.length);
