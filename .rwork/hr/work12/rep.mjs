import fs from 'fs';
const files=fs.readdirSync('.rwork/hr/work12').filter(f=>/^[a-z]\.txt$/.test(f));
let txt={};files.forEach(f=>txt[f]=fs.readFileSync('.rwork/hr/work12/'+f,'utf8'));
for(const l of fs.readFileSync(process.argv[2],'utf8').split('\n').filter(Boolean)){
 const [a,b]=l.split(' ==> ');let hit=0;
 for(const f of files){if(txt[f].includes(a)){txt[f]=txt[f].replace(a,b);hit++}}
 if(hit!==1)console.log('MISS/MULTI',hit,a.slice(0,50));}
files.forEach(f=>fs.writeFileSync('.rwork/hr/work12/'+f,txt[f]));
