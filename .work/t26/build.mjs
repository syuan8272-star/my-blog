import fs from 'node:fs';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const old = fs.readFileSync(dir + '/../bk-old/t-26.jsonl', 'utf8').trim().split('\n').map(l => JSON.parse(l));
const out = [];
for (const f of fs.readdirSync(dir).filter(f => /^b\d+\.mjs$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))) {
  const { default: items } = await import(dir + '/' + f);
  for (const b of items) {
    const o = old[b.i];
    out.push(JSON.stringify({ slug: o.slug, short: o.short, author: o.author, hook: b.hook, desc: b.desc,
      concepts: b.c.map(([t, p, e, x]) => ({ t, p, e, x })), takeaways: b.k }));
  }
}
fs.writeFileSync(dir + '/../t-26.new.jsonl', out.join('\n') + '\n');
