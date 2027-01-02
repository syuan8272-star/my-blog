import { cards } from './lib.mjs';
import { readdirSync, writeFileSync } from 'node:fs';
for (const f of readdirSync('.').filter((f) => /^c\d+\.mjs$/.test(f)).sort()) await import('./' + f);
writeFileSync('../h04.jsonl', cards.map((c) => JSON.stringify(c)).join('\n') + '\n');
console.log(cards.length);
