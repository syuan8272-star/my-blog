import fs from 'fs';let s=fs.readFileSync('a.mjs','utf8');
for(const [a,b] of [['"Multi-touch",[','"Gorilla arm syndrome",['],['"Light-emitting diode",[','"Remote control",[']]) s=s.replace(a,b);
fs.writeFileSync('a.mjs',s)
