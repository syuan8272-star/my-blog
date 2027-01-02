import c from './a.mjs';import fs from 'fs';
console.log(c.length, c.filter(x=>x[4].length>=8).length, c.filter(x=>x[1].startsWith('How does')).length);
fs.writeFileSync('../h19.jsonl',c.map(([s,n,t,w,sl])=>JSON.stringify({slug:'h19-'+s,name:n,thing:t,wiki:w,slides:sl.map(([t,x,q])=>({t,x,q}))})).join('\n')+'\n');
