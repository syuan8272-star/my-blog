// merges hand-written batches t-04.b*.js into t-04.new.jsonl
const fs = require('fs'), path = require('path');
const dir = __dirname;
const out = [];
const patch = require('./t-04.patch.cjs').concat(fs.existsSync(path.join(dir, 't-04.add.txt')) ? fs.readFileSync(path.join(dir, 't-04.add.txt'), 'utf8').split('\n').filter(Boolean).map((l) => l.split('|')) : []);
for (const f of fs.readdirSync(dir).filter((f) => /^t-04\.b\d+\.cjs$/.test(f)).sort((a, b) => parseInt(a.split('.b')[1]) - parseInt(b.split('.b')[1]))) {
  for (const b of require(path.join(dir, f))) {
    const [slug, short, author, hook, desc, cs, takeaways] = b;
    for (const [s, t, f, v] of patch) if (s === slug) { const c = cs.find((c) => c[0] === t); if (c) { const i = { p: 1, e: 2, x: 3 }[f]; c[i] = v[0] === '+' ? c[i] + v.slice(1) : v; } }
    out.push(JSON.stringify({ slug, short, author, hook, desc, concepts: cs.map(([t, p, e, x]) => ({ t, p, e, x })), takeaways }));
  }
}
fs.writeFileSync(path.join(dir, 't-04.new.jsonl'), out.join('\n') + '\n');
console.log(out.length, 'books');
