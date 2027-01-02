import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const old=readFileSync('../../../src/data/how/h03.jsonl','utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l));
const by={};
for(const f of readdirSync('.').filter(f=>/^b\d+\.jsonl$/.test(f)))for(const l of readFileSync(f,'utf8').split('\n').filter(Boolean)){const o=JSON.parse(l);by[o.slug]=o.slides}
const out=old.filter(o=>by[o.slug]).map(o=>({slug:o.slug,name:o.name,thing:o.thing,wiki:o.wiki,slides:by[o.slug]}));
console.log('cards',out.length);
writeFileSync('../r03.jsonl',out.map(o=>JSON.stringify(o)).join('\n')+'\n');
