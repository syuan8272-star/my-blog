import fs from "fs";const f=".work/t28ext.json";const j=JSON.parse(fs.readFileSync(f,"utf8"));
const a=process.argv.slice(2);for(let i=0;i<a.length;i+=2){j[a[i]]=(j[a[i]]||"")+a[i+1]}fs.writeFileSync(f,JSON.stringify(j,null,1));
