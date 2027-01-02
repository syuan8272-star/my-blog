import { readFileSync, writeFileSync } from 'node:fs';
const f = process.argv[2]; let s = readFileSync(f, 'utf8');
const pairs = JSON.parse(readFileSync(0, 'utf8'));
for (const [a, b] of pairs) { if (!s.includes(a)) console.log('MISSING', a.slice(0, 50)); s = s.replace(a, b); }
writeFileSync(f, s);
