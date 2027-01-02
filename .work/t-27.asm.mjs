import fs from 'fs';
const out=[];
for(const f of fs.readdirSync('.work').filter(f=>/^t-27\.b\d+\.jsonl$/.test(f)).sort())
 for(const ln of fs.readFileSync('.work/'+f,'utf8').split('\n').filter(Boolean)){const b=JSON.parse(ln);b.concepts.forEach(c=>delete c.l);out.push(JSON.stringify(b));}
fs.writeFileSync('.work/t-27.new.jsonl',out.join('\n')+'\n');
