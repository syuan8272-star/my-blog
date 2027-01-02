import fs from 'node:fs';
const T={};for(let i=1;i<=19;i++)Object.assign(T,JSON.parse(fs.readFileSync(`.cwork/titles3/t${i}.json`,'utf8')));
for(let i=1;i<=4;i++)Object.assign(T,JSON.parse(fs.readFileSync(`.cwork/titles3/r${i}.json`,'utf8')));
let fix={};try{fix=JSON.parse(fs.readFileSync('.cwork/titles3/fixes.json','utf8'))}catch{}
Object.assign(T,fix);fs.writeFileSync('.cwork/titles3/final.json',JSON.stringify(T,null,1));
console.log(Object.keys(T).length);
