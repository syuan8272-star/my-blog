import fs from 'fs';
const R=[['"nociceptor"','"pain receptor nerve ending"'],['"nausea"','"nausea sick child"'],['Ridges also help you grip things, a bit like','Ridges also help you grip things, a bit like']];
let s=fs.readFileSync('c.mjs','utf8');for(const[a,b]of R)s=s.split(a).join(b);
s=s.replace('The ridges make loops, whorls, or arches, the three main patterns.','The ridges make loops, whorls, or arches, the three main patterns. Look at your own fingertip and you can see one of them.');
fs.writeFileSync('c.mjs',s);
