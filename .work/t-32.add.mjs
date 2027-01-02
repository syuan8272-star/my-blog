// usage: node t-32.add.mjs batchfile.mjs  -> appends to t-32.new.jsonl
import {appendFileSync} from 'node:fs';
const {default: books} = await import(new URL(process.argv[2], 'file://'+process.cwd()+'/'));
for (const [slug,short,author,hook,desc,cs,takeaways] of books)
  appendFileSync('.work/t-32.new.jsonl', JSON.stringify({slug,short,author,hook,desc,concepts:cs.map(([t,p,e,x])=>({t,p,e,x})),takeaways})+'\n');
