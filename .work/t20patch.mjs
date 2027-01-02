import fs from 'fs';
const [file, pf] = process.argv.slice(2);
let s = fs.readFileSync(file, 'utf8');
const pairs = (await import(pf)).default;
for (const [a, b] of pairs) { if (!s.includes(a)) { console.log('MISSING', a.slice(0, 50)); continue; } s = s.replace(a, b); }
fs.writeFileSync(file, s);
