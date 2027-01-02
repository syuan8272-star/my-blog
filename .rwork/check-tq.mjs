import { readFileSync, readdirSync, existsSync } from 'node:fs';
const nn = process.argv[2].padStart(2, '0');
const norm = (q) => q.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
const others = new Set();
for (const f of readdirSync('.rwork/tq').filter((f) => /^t\d\d\.jsonl$/.test(f) && f !== `t${nn}.jsonl`)) for (const l of readFileSync('.rwork/tq/' + f, 'utf8').split('\n').filter(Boolean)) { try { others.add(norm(JSON.parse(l).q)); } catch {} }
const p = `.rwork/tq/t${nn}.jsonl`;
if (!existsSync(p)) { console.log('missing file'); process.exit(1); }
const bad = [], mine = new Set(); let mc = 0, tf = 0, fl = 0;
readFileSync(p, 'utf8').split('\n').filter(Boolean).forEach((l, i) => {
  let s; try { s = JSON.parse(l); } catch { bad.push(`line ${i + 1}: bad JSON`); return; }
  const id = `line ${i + 1}`;
  if (typeof s.q !== 'string' || s.q.length < 8 || s.q.length > 110 || /[–—]/.test(s.q)) bad.push(`${id}: q length/dash "${s.q}"`);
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
if (mc !== 100 || tf !== 50) bad.push(`need 100 multiple choice and 50 true/false, have ${mc} and ${tf}`);
if (fl < 20 || fl > 30) bad.push(`false statements ${fl}, need 20-30`);
console.log(bad.length ? bad.slice(0, 30).join('\n') + (bad.length > 30 ? `\n...${bad.length} problems` : '') : 'ok');
