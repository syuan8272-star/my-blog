// usage: node t23add.mjs batchfile.mjs  -> appends hand-written entries (array of [slug,short,author,hook,desc,[[t,p,e,x]..],[takeaways]]) to t-23.new.jsonl
import fs from 'fs';
const rows=(await import(process.argv[2]+'?'+Date.now())).default;
const out=rows.map(([slug,short,author,hook,desc,cs,takeaways])=>JSON.stringify({slug,short,author,hook,desc,concepts:cs.map(([t,p,e,x])=>({t,p,e,x})),takeaways}));
fs.appendFileSync('t-23.new.jsonl',out.join('\n')+'\n');
