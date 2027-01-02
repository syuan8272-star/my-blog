import { readFileSync, writeFileSync } from 'node:fs';
// usage: node AP.mjs file < JSON [[slug, idx, sentence],...]  appends sentence to that slide
const f = '.rwork/hr/work09/' + process.argv[2]; const L = readFileSync(f, 'utf8').split('\n');
for (const [slug, k, add] of JSON.parse(readFileSync(0, 'utf8'))) {
  const i = L.indexOf('## ' + slug); let n = 0, j = i + 1;
  for (; j < L.length && !L[j].startsWith('## '); j++) if (L[j].includes(' | ') && ++n === k) break;
  if (i < 0 || n !== k) { console.log('MISS', slug, k); continue; } L[j] += ' ' + add;
}
writeFileSync(f, L.join('\n'));
