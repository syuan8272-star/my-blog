import fs from 'fs';
const R=[['"Pixel",[','"Pixel density",['],['"Inkjet printing",[','"Thermal inkjet",['],['"3D printing",[','"Fused filament fabrication",['],['"Streaming media",[','"Video on demand",['],['"Webcam",[','"Videoconferencing",['],
['Guards, locks and cameras keep the machines safe.','Guards, locks and cameras keep the machines safe, so that nobody can walk in and unplug anything.']];
for(const f of ['a','b','c','d','e']){let s=fs.readFileSync(f+'.mjs','utf8');for(const [a,b] of R)s=s.split(a).join(b);fs.writeFileSync(f+'.mjs',s);}
