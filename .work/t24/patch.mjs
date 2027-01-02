import fs from 'fs';
const [file,...rest]=process.argv.slice(2);
const pairs=JSON.parse(fs.readFileSync(file+'.patch.json','utf8'));
let s=fs.readFileSync(file,'utf8');
for(const [a,b] of pairs){ if(!s.includes(a)){console.log('MISSING',a.slice(0,50));continue;} s=s.replace(a,()=>b);}
fs.writeFileSync(file,s);
