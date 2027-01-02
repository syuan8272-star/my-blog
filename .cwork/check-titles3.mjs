import fs from 'node:fs';
const d='src/data/stories/';const chunks=JSON.parse(fs.readFileSync('.cwork/chunks.json','utf8'));
const rows=(f)=>fs.readFileSync(d+f,'utf8').split('\n').filter(Boolean).map((l)=>JSON.parse(l));
const load=(i)=>{try{return JSON.parse(fs.readFileSync(`.cwork/titles3/t${i+1}.json`,'utf8'))}catch{return null}};
const arg=process.argv[2];const idx=arg==='all'?chunks.map((_,i)=>i):[+arg-1];
let bad=0;const w=(m)=>{console.log(m);bad++};
const all=new Map();chunks.forEach((_,i)=>{const t=load(i);if(t)for(const[s,v]of Object.entries(t)){const k=String(v).toLowerCase().replace(/^(the|a|an) /,'');(all.get(k)||all.set(k,[]).get(k)).push(s)}});
for(const i of idx){const t=load(i);if(!t){w(`t${i+1}: missing`);continue}
 const st=chunks[i].flatMap(rows);const want=st.map((s)=>s.slug);
 for(const s of want)if(typeof t[s]!=='string')w(`missing ${s}`);for(const s of Object.keys(t))if(!want.includes(s))w(`extra ${s}`);
 let the=0;const fw={};
 for(const s of st){const v=t[s.slug];if(typeof v!=='string')continue;
  const n=v.trim().split(/\s+/).length;if(n<3||n>9)w(`${s.slug}: ${n} words: ${v}`);if(v.length>64)w(`${s.slug}: ${v.length} chars: ${v}`);
  if(/[–—:"“”?!]|\s-\s/.test(v))w(`${s.slug}: forbidden punctuation: ${v}`);
  if(/^the\b/i.test(v))the++;const f2=v.toLowerCase().split(/\s+/).slice(0,2).join(' ');fw[f2]=(fw[f2]||0)+1;
  const g=all.get(v.toLowerCase().replace(/^(the|a|an) /,''));if(g.length>1)w(`${s.slug}: duplicate "${v}" also ${g.filter((x)=>x!==s.slug).join(',')}`);
  const text=(s.body+' '+s.desc+' '+s.hook).toLowerCase().replace(/,(?=\d)/g,'');
  for(const m of v.replace(/,(?=\d)/g,'').match(/\d[\d.]*\d|\d/g)||[]){if(!text.includes(m))w(`${s.slug}: number ${m} not in text: ${v}`)}}
 if(the>want.length*0.45)w(`t${i+1}: ${the}/${want.length} start with "The" (max 45%)`);
 for(const[k,c]of Object.entries(fw))if(c>6)w(`t${i+1}: "${k}" starts ${c} titles (max 6)`);}
console.log(bad?`${bad} problems`:'ok');
