import fs from 'node:fs';
const [f, ...pairs] = process.argv.slice(2);
let s = fs.readFileSync(f, 'utf8');
for (let i = 0; i < pairs.length; i += 2) { if (!s.includes(pairs[i])) console.log('NOT FOUND', pairs[i]); s = s.replace(pairs[i], pairs[i+1]); }
fs.writeFileSync(f, s);
