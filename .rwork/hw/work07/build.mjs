import {writeFileSync} from 'fs';
import a from './a.mjs'; import b from './b.mjs'; import c from './c.mjs'; import d from './d.mjs'; import e from './e.mjs';
const all=[...a,...b,...c,...d,...e];
const out=all.map(([s,name,thing,wiki,sl])=>JSON.stringify({slug:'h07-'+s,name,thing,wiki,slides:sl.map(([t,x,q])=>({t,x,q}))}));
writeFileSync('/Users/syuan8272/Desktop/my-blog/.rwork/hw/h07.jsonl',out.join('\n')+'\n');
