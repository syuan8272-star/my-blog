// usage: node ap.mjs bN.mjs  (reads patches from ap-data.json): [[i,titlePrefix,field,suffix,mode]] mode 'a' append (default) or 'r' replace
import fs from 'node:fs';
const f = process.argv[2];
let s = fs.readFileSync(f,'utf8');
const P = JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
for (const [i,tp,fld,suf] of P) {
  // locate concept array row starting with ["tp
  const k = s.indexOf('["'+tp); if (k<0){console.log('NF',tp);continue;}
  const end = s.indexOf('"],', k); const endRow = end<0?s.indexOf('"]]',k):end;
  const rowEnd = Math.min(...[s.indexOf('"],\n',k), s.indexOf('"]],\n',k)].filter(x=>x>=0));
  let row = s.slice(k,rowEnd);
  // fields split by '","'
  const parts = row.slice(2).split('","'); // t,p,e,x(last has no trailing quote)
  const idx = {p:1,e:2,x:3}[fld];
  parts[idx] += ' '+suf;
  const nr = '["'+parts.join('","');
  s = s.slice(0,k)+nr+s.slice(rowEnd);
}
fs.writeFileSync(f,s);
