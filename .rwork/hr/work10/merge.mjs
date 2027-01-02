import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const old=readFileSync('src/data/how/h10.jsonl','utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
const by={};
for(const f of readdirSync('.rwork/hr/work10').filter(f=>/^[a-z]\.txt$/.test(f))){
 let cur;
 for(const l of readFileSync('.rwork/hr/work10/'+f,'utf8').split('\n')){
  if(l.startsWith('@')){cur=by[l.slice(1).trim()]=[];continue}
  const i=l.indexOf(' | '); if(i>0&&cur) cur.push({t:l.slice(0,i).trim(),x:l.slice(i+3).trim()});
 }}
const out=old.map(o=>({slug:o.slug,name:o.name,thing:o.thing,wiki:o.wiki,slides:by[o.slug]||[]}));
console.log('authored',Object.keys(by).length);
writeFileSync('.rwork/hr/r10.jsonl',out.map(c=>JSON.stringify(c)).join('\n')+'\n');
