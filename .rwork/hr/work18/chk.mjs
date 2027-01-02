import { readFileSync } from 'node:fs';
const nn = process.argv[2].padStart(2, '0');
const old = readFileSync(`src/data/how/h${nn}.jsonl`, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
let out; try { out = readFileSync(`.rwork/hr/r${nn}.jsonl`, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)); } catch (e) { console.log('missing or bad file: ' + e.message.slice(0, 80)); process.exit(1); }
const bad = [];
if (out.length !== old.length) bad.push(`cards ${out.length} want ${old.length}`);
const wc = (s) => s.trim().split(/\s+/).filter(Boolean).length;
old.forEach((o, i) => {
  const c = out[i]; if (!c || !c.slides.length) return;
  const id = o.slug;
  if (Object.keys(c).join() !== 'slug,name,thing,wiki,slides') bad.push(`${id}: fields ${Object.keys(c)}`);
  for (const k of ['slug', 'name', 'thing', 'wiki']) if (c[k] !== o[k]) bad.push(`${id}: ${k} changed`);
  const S = c.slides || [];
  if (S.length < 5 || S.length > 10) bad.push(`${id}: ${S.length} slides (5-10)`);
  const titles = new Set(); let sents = 0, long = 0;
  S.forEach((s, k) => {
    const sid = `${id}#${k + 1}`;
    if (Object.keys(s).join() !== 't,x') bad.push(`${sid}: slide fields ${Object.keys(s)}`);
    const t = String(s.t || ''), x = String(s.x || ''), w = wc(x);
    if (wc(t) < 2 || wc(t) > 6) bad.push(`${sid}: title words "${t}"`);
    if (titles.has(t.toLowerCase())) bad.push(`${sid}: repeated title`); titles.add(t.toLowerCase());
    const min = k === S.length - 1 ? 60 : 45;
    if (w < min || w > 95 || x.length > 620) bad.push(`${sid}: ${w} words/${x.length} chars (${min}-95, 620)`);
    if (/[–—]/.test(t + x)) bad.push(`${sid}: dash`);
    if (k === 0 && !/\?\s*$/.test(x)) bad.push(`${sid}: slide 1 must end with ?`);
    for (const se of x.split(/(?<=[.!?])\s+/)) { const n = wc(se); sents++; if (n > 18) long++; if (n > 24) bad.push(`${sid}: sentence of ${n} words`); }
  });
  if (sents && long / sents > 0.15) bad.push(`${id}: too many long sentences (${long}/${sents})`);
});
console.log(bad.length ? bad.slice(0, 9999).join('\n') + (bad.length > 40 ? `\n...${bad.length} problems` : '') : `ok (${out.length})`);
