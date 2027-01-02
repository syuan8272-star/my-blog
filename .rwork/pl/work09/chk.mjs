import { readFileSync, readdirSync, existsSync } from 'node:fs';
const nn = process.argv[2].padStart(2, '0');
const seenSlug = new Set(), seenWiki = new Set();
for (const f of readdirSync('src/data/places')) for (const l of readFileSync('src/data/places/' + f, 'utf8').split('\n').filter(Boolean)) { const s = JSON.parse(l); seenSlug.add(s.slug); seenWiki.add(s.wiki.toLowerCase()); }
const other = new Set();
for (const f of readdirSync('.rwork/pl').filter((f) => /^p\d\d\.jsonl$/.test(f) && f !== `p${nn}.jsonl`)) for (const l of readFileSync('.rwork/pl/' + f, 'utf8').split('\n').filter(Boolean)) { try { const s = JSON.parse(l); other.add(s.slug); other.add('w:' + s.wiki.toLowerCase()); } catch {} }
const p = `.rwork/pl/p${nn}.jsonl`;
if (!existsSync(p)) { console.log('missing file'); process.exit(1); }
const lines = readFileSync(p, 'utf8').split('\n').filter(Boolean);
const bad = [], mine = new Set(), myw = new Set(), ctry = {};
if (lines.length !== 50) bad.push(`${lines.length} lines, need 50`);
let five = 0;
lines.forEach((l, i) => {
  let s; try { s = JSON.parse(l); } catch { bad.push(`line ${i + 1}: bad JSON`); return; }
  const id = s.slug || `line${i + 1}`;
  if (Object.keys(s).join() !== 'slug,name,country,hook,wiki,slides') bad.push(`${id}: fields/order`);
  if (!new RegExp(`^p${nn}-[a-z0-9-]+$`).test(s.slug)) bad.push(`${id}: slug format`);
  if (mine.has(s.slug) || seenSlug.has(s.slug) || other.has(s.slug)) bad.push(`${id}: duplicate slug`);
  mine.add(s.slug);
  const w = (s.wiki || '').toLowerCase();
  if (!w) bad.push(`${id}: no wiki`); else if (myw.has(w) || seenWiki.has(w) || other.has('w:' + w)) bad.push(`${id}: wiki "${s.wiki}" already used`);
  myw.add(w);
  if (!s.name || s.name.length > 40) bad.push(`${id}: name`);
  if (!/^[^,]+, .+/.test(s.country || '') || s.country.length > 60) bad.push(`${id}: country "${s.country}"`);
  const c = (s.country || '').split(',').pop().trim(); ctry[c] = (ctry[c] || 0) + 1;
  if (!s.hook || s.hook.length < 90 || s.hook.length > 200) bad.push(`${id}: hook length ${s.hook?.length}`);
  if (!Array.isArray(s.slides) || s.slides.length < 4 || s.slides.length > 5) { bad.push(`${id}: ${s.slides?.length} slides`); return; }
  if (s.slides.length === 5) five++;
  const qs = new Set();
  s.slides.forEach((d, k) => {
    if (Object.keys(d).join() !== 't,x,q') bad.push(`${id}#${k + 1}: fields`);
    const tw = d.t.trim().split(/\s+/).length;
    if (tw < 2 || tw > 6 || /[:"?–—]/.test(d.t)) bad.push(`${id}#${k + 1}: title "${d.t}"`);
    const xw = d.x.trim().split(/\s+/).length;
    if (xw < 36 || xw > 58 || d.x.length > 340) bad.push(`${id}#${k + 1}: text ${xw} words/${d.x.length} chars`);
    const qw = d.q.trim().split(/\s+/).length;
    if (qw < 2 || qw > 7) bad.push(`${id}#${k + 1}: q "${d.q}"`);
    if (qs.has(d.q.toLowerCase())) bad.push(`${id}#${k + 1}: repeated q`);
    qs.add(d.q.toLowerCase());
    if (/[–—]/.test(d.t + d.x)) bad.push(`${id}#${k + 1}: dash char`);
  });
  if (/[–—]/.test(s.hook)) bad.push(`${id}: dash in hook`);
});
const sc = {}; lines.forEach((l) => { try { JSON.parse(l).slides.forEach((d) => d.x.split(/(?<=[.!?])\s+/).forEach((t) => (sc[t] = (sc[t] || 0) + 1))); } catch {} });
for (const [t, v] of Object.entries(sc)) if (v > 2) bad.push(`boilerplate sentence x${v}: "${t.slice(0, 60)}"`);
if (five < 40) bad.push(`only ${five} places have 5 slides (need 40+)`);
for (const [k, v] of Object.entries(ctry)) if (v > 8) bad.push(`country ${k} x${v} (max 8)`);
console.log(bad.length ? bad.slice(0, 200).join('\n') + `\n${bad.length} problems` : 'ok');
