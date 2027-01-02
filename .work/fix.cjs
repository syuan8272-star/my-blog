const fs=require('fs');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');
const R=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
for(const [a,b] of R){ if(!s.includes(a)){console.log('MISSING',a);continue;} s=s.replace(a,b);} fs.writeFileSync(f,s);
