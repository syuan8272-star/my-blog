import fs from "fs";const f=".work/t28ext.json";const j=JSON.parse(fs.readFileSync(f,"utf8"));
j["get-up|The overfeeding experiment|x"]=" The body's own habits decided who gained.";
fs.writeFileSync(f,JSON.stringify(j,null,1));
