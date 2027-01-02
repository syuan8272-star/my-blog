import fs from 'fs';
const [f,...r]=process.argv.slice(2); let s=fs.readFileSync(f,'utf8');
for(let i=0;i<r.length;i+=2){ if(!s.includes(r[i])){console.error('MISSING',r[i]);process.exit(1)} s=s.replace(r[i],r[i+1]); }
fs.writeFileSync(f,s);
