import { readFileSync, existsSync } from 'node:fs';
const nn = process.argv[2].padStart(2, '0');
const inp = readFileSync(`.rwork/bs/in${nn}.txt`, 'utf8').split('\n').filter(Boolean).map((l) => l.split(' | '));
const f = `.rwork/bs/out${nn}.tsv`;
if (!existsSync(f)) { console.log('missing file'); process.exit(1); }
const out = new Map(), bad = [], subs = {};
for (const l of readFileSync(f, 'utf8').split('\n').filter(Boolean)) {
  const i = l.indexOf(' | '); if (i < 0) { bad.push('bad line: ' + l.slice(0, 50)); continue; }
  const s = l.slice(0, i), t = l.slice(i + 3).trim();
  if (out.has(s)) bad.push(`${s}: twice`); out.set(s, t);
}
for (const [slug, short] of inp) {
  const t = out.get(slug);
  if (t === undefined) { bad.push(`${slug}: missing`); continue; }
  const w = t.split(/\s+/).length;
  if (w < 3 || w > 9 || t.length > 58) bad.push(`${slug}: "${t}" (3-9 words, 58 chars)`);
  if (/[–—]/.test(t) || /\.$/.test(t) || /["“”:;?!]/.test(t)) bad.push(`${slug}: "${t}" punctuation (no dash, colon, quote, ending period)`);
  if (t.toLowerCase().includes(short.toLowerCase()) && short.length > 6) bad.push(`${slug}: repeats the title`);
  subs[t.toLowerCase()] = (subs[t.toLowerCase()] || 0) + 1;
}
for (const s of out.keys()) if (!inp.some((r) => r[0] === s)) bad.push(`${s}: not in input`);
for (const [t, n] of Object.entries(subs)) if (n > 1) bad.push(`"${t}" used ${n} times`);
console.log(bad.length ? bad.slice(0, 40).join('\n') + (bad.length > 40 ? `\n...${bad.length} problems` : '') : `ok (${out.size})`);
