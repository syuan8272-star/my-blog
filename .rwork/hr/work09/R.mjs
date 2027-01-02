import { readFileSync, writeFileSync } from 'node:fs';
// usage: node R.mjs file  (pairs from stdin JSON [[a,b],...])
const f = '.rwork/hr/work09/' + process.argv[2]; let s = readFileSync(f, 'utf8');
for (const [a, b] of JSON.parse(readFileSync(0, 'utf8'))) { if (!s.includes(a)) { console.log('MISS', a.slice(0, 50)); continue; } s = s.replace(a, b); }
writeFileSync(f, s);
