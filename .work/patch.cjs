// usage: node patch.cjs file pairs.json-ish via stdin lines "old=>new"
const fs=require('fs');const f=process.argv[2];let s=fs.readFileSync(f,'utf8');
for(const l of fs.readFileSync(0,'utf8').split('\n').filter(Boolean)){const [a,b]=l.split('=>');if(!s.includes(a)){console.log('MISSING',a);continue}s=s.replace(a,b)}
fs.writeFileSync(f,s);
