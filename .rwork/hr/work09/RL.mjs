import { readFileSync, writeFileSync } from 'node:fs';
// usage: node RL.mjs file < JSON [[slug, idx, "title | text"],...]  replaces that slide line
const f = '.rwork/hr/work09/' + process.argv[2]; const L = readFileSync(f, 'utf8').split('\n');
for (const [slug, k, line] of JSON.parse(readFileSync(0, 'utf8'))) {
  const i = L.indexOf('## ' + slug); let n = 0, j = i + 1;
  for (; j < L.length && !L[j].startsWith('## '); j++) if (L[j].includes(' | ') && ++n === k) break;
  if (i < 0 || n !== k) { console.log('MISS', slug, k); continue; } L[j] = line;
}
writeFileSync(f, L.join('\n'));
