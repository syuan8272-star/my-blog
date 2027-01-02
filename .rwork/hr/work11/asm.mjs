import fs from 'node:fs';
const old=fs.readFileSync('src/data/how/h11.jsonl','utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
const d='.rwork/hr/work11/';const m={};
for(const f of fs.readdirSync(d).filter(f=>/^b\d+\.txt$/.test(f)).sort()){let c;for(const l of fs.readFileSync(d+f,'utf8').split('\n')){if(!l.trim())continue;if(l[0]==='@'){c=m[l.slice(1).trim()]=[];}else{const i=l.indexOf('|');c.push({t:l.slice(0,i).trim(),x:l.slice(i+1).trim()});}}}
const out=old.filter(o=>m[o.slug]).map(o=>JSON.stringify({slug:o.slug,name:o.name,thing:o.thing,wiki:o.wiki,slides:m[o.slug]}));
console.error(out.length+' cards written');
fs.writeFileSync('.rwork/hr/r11.jsonl',out.join('\n')+'\n');
