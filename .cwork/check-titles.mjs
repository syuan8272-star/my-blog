// node .cwork/check-titles.mjs N   -> validates .cwork/titles/tN.json ; node .cwork/check-titles.mjs all
import fs from 'node:fs';
const d = 'src/data/stories/';
const chunks = JSON.parse(fs.readFileSync('.cwork/chunks.json', 'utf8'));
const slugsOf = (i) => chunks[i].flatMap((f) => fs.readFileSync(d + f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l).slug));
const load = (i) => { try { return JSON.parse(fs.readFileSync(`.cwork/titles/t${i + 1}.json`, 'utf8')); } catch { return null; } };
const arg = process.argv[2];
const idx = arg === 'all' ? chunks.map((_, i) => i) : [+arg - 1];
let bad = 0; const w = (m) => { console.log(m); bad++; };
const global = new Map();
chunks.forEach((_, i) => { const t = load(i); if (t) for (const [s, v] of Object.entries(t)) { const k = String(v).toLowerCase().replace(/^the /, ''); (global.get(k) || global.set(k, []).get(k)).push(s); } });
for (const i of idx) {
  const t = load(i); if (!t) { w(`t${i + 1}: missing file`); continue; }
  const want = slugsOf(i);
  for (const s of want) if (typeof t[s] !== 'string') w(`missing ${s}`);
  for (const s of Object.keys(t)) if (!want.includes(s)) w(`extra ${s}`);
  let the = 0;
  for (const [s, v] of Object.entries(t)) {
    const n = v.trim().split(/\s+/).length;
    if (n < 3 || n > 9) w(`${s}: ${n} words: ${v}`);
    if (v.length > 60) w(`${s}: ${v.length} chars: ${v}`);
    if (/[–—:"“”]|\s-\s/.test(v)) w(`${s}: forbidden punctuation: ${v}`);
    if (/^the\b/i.test(v)) the++;
    const g = global.get(v.toLowerCase().replace(/^the /, '')); if (g.length > 1) w(`${s}: duplicate title "${v}" also ${g.filter((x) => x !== s).join(',')}`);
  }
  if (the > want.length / 2.5) w(`t${i + 1}: ${the}/${want.length} start with "The" (max ~40%)`);
}
console.log(bad ? `${bad} problems` : 'ok');
