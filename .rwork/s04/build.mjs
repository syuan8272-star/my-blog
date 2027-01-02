import {writeFileSync} from 'node:fs';
import * as a from './a.mjs'; import * as b from './b.mjs'; import * as c from './c.mjs'; import * as d from './d.mjs'; import * as e from './e.mjs'; import * as f from './f.mjs';
const all=[...a.S,...b.S,...c.S,...d.S,...e.S,...f.S];
writeFileSync('/Users/syuan8272/Desktop/my-blog/.rwork/r04.jsonl',all.map(([title,slug,hook,desc,wiki,p])=>JSON.stringify({title,slug:'r04-'+slug,hook,desc,wiki,body:p.join('\n\n')})).join('\n')+'\n');
console.log(all.length);
