const fs=require('fs');
const old=fs.readFileSync(__dirname+'/bk-old/t-01.jsonl','utf8').trim().split('\n').map(l=>JSON.parse(l));
exports.B=(i,hook,desc,cs,takeaways)=>{const o=old[i];
 const b={slug:o.slug,short:o.short,author:o.author,hook,desc,concepts:cs.map(([t,p,e,x])=>({t,p,e,x})),takeaways};
 fs.appendFileSync(__dirname+'/t-01.new.jsonl',JSON.stringify(b)+'\n');};
