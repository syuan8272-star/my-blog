import fs from 'node:fs';
const old=Object.fromEntries(fs.readFileSync('../bk-old/t-03.jsonl','utf8').trim().split('\n').map(l=>{const o=JSON.parse(l);return[o.slug,o]}));
const arr=(await import('./'+process.argv[2])).default;
const out=arr.map(([slug,hook,desc,cs,takeaways])=>{const o=old[slug];if(!o)throw new Error('slug '+slug);
return JSON.stringify({slug,short:o.short,author:o.author,hook,desc,concepts:cs.map(([t,p,e,x])=>({t,p,e,x})),takeaways})}).join('\n')+'\n';
fs.appendFileSync('../t-03.new.jsonl',out);console.log('appended',arr.length);
