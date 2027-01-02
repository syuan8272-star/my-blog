import fs from 'node:fs';
const d='src/data/stories/';const all={};
for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.jsonl')))for(const l of fs.readFileSync(d+f,'utf8').split('\n').filter(Boolean)){const o=JSON.parse(l);all[o.slug]=o}
const ch=JSON.parse(fs.readFileSync('.cwork/redo.json','utf8'));const n=+process.argv[2];let t;try{t=JSON.parse(fs.readFileSync(`.cwork/titles3/r${n}.json`,'utf8'))}catch{console.log('missing file');process.exit(1)}
let bad=0;const w=(m)=>{console.log(m);bad++};
const others=new Set();for(let i=1;i<=19;i++){const x=JSON.parse(fs.readFileSync(`.cwork/titles3/t${i}.json`,'utf8'));for(const[k,v]of Object.entries(x))if(!ch.flat().includes(k))others.add(v.toLowerCase().replace(/^(the|a|an) /,''))}
const seen=new Set();let the=0;
for(const s of ch[n-1]){const v=t[s];if(typeof v!=='string'){w('missing '+s);continue}
 const o=all[s],wc=v.trim().split(/\s+/).length;if(wc<3||wc>9)w(`${s}: ${wc} words: ${v}`);if(v.length>64)w(`${s}: ${v.length} chars`);
 if(/[–—:"“”?!]|\s-\s/.test(v))w(`${s}: punctuation: ${v}`);if(v===o.title)w(`${s}: unchanged`);
 const k=v.toLowerCase().replace(/^(the|a|an) /,'');if(seen.has(k)||others.has(k))w(`${s}: duplicate ${v}`);seen.add(k);
 if(/^the\b/i.test(v))the++;
 const text=(o.body+' '+o.desc+' '+o.hook).toLowerCase().replace(/,(?=\d)/g,'');for(const m of v.replace(/,(?=\d)/g,'').match(/\d[\d.]*\d|\d/g)||[])if(!text.includes(m))w(`${s}: number ${m} not in text: ${v}`)}
for(const s of Object.keys(t))if(!ch[n-1].includes(s))w('extra '+s);
if(the>ch[n-1].length*0.45)w(`${the} start with The`);
console.log(bad?bad+' problems':'ok');
