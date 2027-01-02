import { readFileSync, readdirSync, existsSync } from 'node:fs';
const nn = process.argv[2].padStart(2, '0');
const norm = (q) => q.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
const others = new Set();
for (const l of readdirSync('src/data/trivia').filter((f) => /^q\d\d\.jsonl$/.test(f)).flatMap((f) => readFileSync('src/data/trivia/' + f, 'utf8').split('\n').filter(Boolean))) others.add(norm(JSON.parse(l).q));
for (const f of readdirSync('.rwork/tu').filter((f) => /^u\d\d\.jsonl$/.test(f) && f !== `u${nn}.jsonl`)) for (const l of readFileSync('.rwork/tu/' + f, 'utf8').split('\n').filter(Boolean)) { try { others.add(norm(JSON.parse(l).q)); } catch {} }
const p = `.rwork/tu/u${nn}.jsonl`;
if (!existsSync(p)) { console.log('missing file'); process.exit(1); }
const bad = [], mine = new Set(); let mc = 0, tf = 0, fl = 0;
readFileSync(p, 'utf8').split('\n').filter(Boolean).forEach((l, i) => {
  let s; try { s = JSON.parse(l); } catch { bad.push(`line ${i + 1}: bad JSON`); return; }
  const id = `line ${i + 1}`;
  if (typeof s.q !== 'string' || s.q.length < 8 || s.q.length > 110 || /[–—]/.test(s.q)) bad.push(`${id}: q length/dash "${s.q}"`);
  if (/flag/i.test(s.q)) bad.push(`${id}: flag question "${s.q}"`);
  const k = norm(s.q || ''); if (mine.has(k) || others.has(k)) bad.push(`${id}: duplicate question "${s.q}"`); mine.add(k);
  if (Array.isArray(s.a)) {
    mc++;
    if (s.a.length !== 4 || new Set(s.a.map((x) => String(x).toLowerCase())).size !== 4 || s.a.some((x) => typeof x !== 'string' || !x || x.length > 28 || /[–—]/.test(x))) bad.push(`${id}: choices "${s.a}"`);
    if (Object.keys(s).join() !== 'q,a') bad.push(`${id}: fields`);
  } else if (typeof s.tf === 'boolean') {
    tf++; if (!s.tf) fl++;
    if (Object.keys(s).join() !== 'q,tf' || /\?$/.test(s.q)) bad.push(`${id}: tf must be a statement, fields q,tf`);
  } else bad.push(`${id}: neither a nor tf`);
});
if (mc !== 140 || tf !== 60) bad.push(`need 140 multiple choice and 60 true/false, have ${mc} and ${tf}`);
if (fl < 24 || fl > 36) bad.push(`false statements ${fl}, need 24-36`);
console.log(bad.length ? bad.slice(0, 30).join('\n') + (bad.length > 30 ? `\n...${bad.length} problems` : '') : 'ok');
