import {readFileSync,writeFileSync,existsSync} from 'node:fs';
const old=readFileSync('src/data/how/h17.jsonl','utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
let all=[];for(const f of ['b1','b2','b3','b4','b5']){const p=`.rwork/hr/work17/${f}.mjs`;if(existsSync(p))all=all.concat((await import('./'+f+'.mjs?'+Date.now())).default)}
const out=all.map((s,i)=>({slug:old[i].slug,name:old[i].name,thing:old[i].thing,wiki:old[i].wiki,slides:s.map(([t,x])=>({t,x}))}));
writeFileSync('.rwork/hr/r17.jsonl',out.map(o=>JSON.stringify(o)).join('\n')+'\n');
console.log(out.length+' cards');
