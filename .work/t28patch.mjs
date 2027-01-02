import fs from "fs";
const f=process.argv[2];let s=fs.readFileSync(f,"utf8");
const pairs=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));
for(const [a,b] of pairs){if(!s.includes(a)){console.log("NOT FOUND:",a);continue}s=s.replace(a,b)}
fs.writeFileSync(f,s);
