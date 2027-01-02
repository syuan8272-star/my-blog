// node .cwork/chunk.mjs            -> writes .cwork/chunks.json (20 chunks of story files)
// node .cwork/chunk.mjs N          -> prints digest of chunk N (slug | hook | desc | body start)
import fs from 'node:fs';
const d = 'src/data/stories/';
const files = fs.readdirSync(d).filter((f) => f.endsWith('.jsonl')).sort();
const rows = (f) => fs.readFileSync(d + f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
if (!process.argv[2]) {
  const total = files.reduce((n, f) => n + rows(f).length, 0), N = 20, per = Math.ceil(total / N);
  const chunks = [[]]; let c = 0;
  for (const f of files) { const n = rows(f).length; if (c >= per && chunks.length < N) { chunks.push([]); c = 0; } chunks.at(-1).push(f); c += n; }
  fs.writeFileSync('.cwork/chunks.json', JSON.stringify(chunks));
  console.log(chunks.map((x, i) => `${i + 1}: ${x.length} files, ${x.reduce((n, f) => n + rows(f).length, 0)} stories`).join('\n'));
} else {
  const chunks = JSON.parse(fs.readFileSync('.cwork/chunks.json', 'utf8'));
  for (const f of chunks[+process.argv[2] - 1]) for (const s of rows(f)) console.log(`## ${s.slug}\nCURRENT TITLE: ${s.title||""}\nHOOK: ${s.hook}\nDESC: ${s.desc}\nBODY: ${s.body.replace(/\n+/g, ' ').slice(0, +process.argv[3] || 700)}\n`);
}
