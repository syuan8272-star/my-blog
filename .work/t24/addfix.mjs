import fs from 'fs';
const f=JSON.parse(fs.readFileSync('.work/t24/fixes.json','utf8'));
const add=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
Object.assign(f,add);
fs.writeFileSync('.work/t24/fixes.json',JSON.stringify(f,null,1));
