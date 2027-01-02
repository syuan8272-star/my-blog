import fs from 'node:fs';
let all=[];for(const b of ['b1','b2','b3','b4','b5'])all.push(...(await import(`./${b}.mjs`)).default);
fs.writeFileSync('../h14.jsonl',all.map(c=>JSON.stringify(c)).join('\n')+'\n');
console.log(all.length);
