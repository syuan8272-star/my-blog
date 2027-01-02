import fs from 'node:fs';
const T=JSON.parse(fs.readFileSync('.cwork/titles2/final.json','utf8'));const d='src/data/stories/';let n=0;
for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.jsonl'))){
 const out=fs.readFileSync(d+f,'utf8').split('\n').map((l)=>{if(!l.trim())return l;const o=JSON.parse(l);const t=T[o.slug];if(!t)return l;
  const m=/^\{"title": "(?:[^"\\]|\\.)*", /.exec(l);if(!m)throw new Error('no title prefix '+o.slug);n++;return '{"title": '+JSON.stringify(t)+', '+l.slice(m[0].length);});
 fs.writeFileSync(d+f,out.join('\n'));}
console.log('replaced',n);
