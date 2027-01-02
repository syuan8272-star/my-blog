import {writeFileSync} from 'node:fs';
const all=[];
for (const f of 'abcdef') all.push(...(await import(`./r18${f}.mjs`)).default);
writeFileSync('.rwork/r18.jsonl', all.map(([title,slug,hook,desc,wiki,body])=>JSON.stringify({title,slug,hook,desc,wiki,body:body.trim()})).join('\n')+'\n');
