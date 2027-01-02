import fs from "fs";const f=".work/t28ext.json";const j=JSON.parse(fs.readFileSync(f,"utf8"));
j["knocking-on-heavens-door|Her father's pacemaker|x"]=" It treated a heart rhythm, not the person.";
fs.writeFileSync(f,JSON.stringify(j,null,1));
