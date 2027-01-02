// usage: node t-18.wrap.mjs batchfile.mjs  -> appends JSON lines to t-18.new.jsonl
import { readFileSync, appendFileSync } from 'node:fs';
const old = Object.fromEntries(readFileSync('bk-old/t-18.jsonl','utf8').split('\n').filter(Boolean).map(l=>{const o=JSON.parse(l);return [o.slug,o]}));
const arr = (await import(process.argv[2]+'?'+Date.now())).default;
for (const b of arr) {
  const o = old[b.slug]; if (!o) throw new Error('bad slug '+b.slug);
  const line = {slug:o.slug, short:o.short, author:o.author, hook:b.hook, desc:b.desc, concepts:b.c.map(([t,p,e,x])=>({t,p,e,x})), takeaways:b.k};
  appendFileSync('t-18.new.jsonl', JSON.stringify(line)+'\n');
}
console.log('appended', arr.length);
