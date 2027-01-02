import fs from 'fs';
const F='/Users/syuan8272/Desktop/my-blog/.work/t-13.new.jsonl';
const L=fs.readFileSync(F,'utf8').trim().split('\n').map(l=>JSON.parse(l));
const P=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
for(const [s,i,f,t] of P){const o=L.find(x=>x.slug===s);if(!o){console.log('no',s);continue}
 o.concepts[i][f]=o.concepts[i][f]+' '+t;}
fs.writeFileSync(F,L.map(o=>JSON.stringify(o)).join('\n')+'\n');
