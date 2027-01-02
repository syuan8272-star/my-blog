import { readFileSync, readdirSync, existsSync } from 'node:fs';
const nn = process.argv[2].padStart(2, '0');
const dir = 'src/data/stories/';
const seenSlug = new Set(), seenWiki = new Set();
for (const f of readdirSync(dir)) for (const l of readFileSync(dir + f, 'utf8').split('\n').filter(Boolean)) { const s = JSON.parse(l); seenSlug.add(s.slug); seenWiki.add((s.wiki || '').toLowerCase()); }
const other = new Map();
for (const f of readdirSync('.rwork').filter((f) => /^r\d\d\.jsonl$/.test(f) && f !== `r${nn}.jsonl`)) for (const l of readFileSync('.rwork/' + f, 'utf8').split('\n').filter(Boolean)) { try { const s = JSON.parse(l); other.set(s.slug, f); other.set('w:' + s.wiki.toLowerCase(), f); } catch {} }
const p = `.rwork/r${nn}.jsonl`;
if (!existsSync(p)) { console.log('missing file'); process.exit(1); }
const lines = readFileSync(p, 'utf8').split('\n').filter(Boolean);
const bad = []; const mine = new Set(), myw = new Set(), first2 = {}; let the = 0;
if (lines.length !== 50) bad.push(`${lines.length} lines, need 50`);
lines.forEach((l, i) => {
  let s; try { s = JSON.parse(l); } catch { bad.push(`line ${i + 1}: bad JSON`); return; }
  const id = s.slug || `line${i + 1}`;
  if (Object.keys(s).join() !== 'title,slug,hook,desc,wiki,body') bad.push(`${id}: fields/order`);
  if (!new RegExp(`^r${nn}-[a-z0-9-]+$`).test(s.slug)) bad.push(`${id}: slug format`);
  if (mine.has(s.slug) || seenSlug.has(s.slug) || other.has(s.slug)) bad.push(`${id}: duplicate slug`);
  mine.add(s.slug);
  const w = (s.wiki || '').toLowerCase();
  if (!w) bad.push(`${id}: no wiki`); else if (myw.has(w) || seenWiki.has(w) || other.has('w:' + w)) bad.push(`${id}: wiki "${s.wiki}" already used`);
  myw.add(w);
  const tw = s.title.trim().split(/\s+/).length;
  if (tw < 3 || tw > 9 || s.title.length > 64 || /[-–—:"“”?]/.test(s.title.replace(/(\w)-(\w)/g, '$1$2'))) bad.push(`${id}: title "${s.title}"`);
  if (/^The /.test(s.title)) the++;
  const f2 = s.title.split(/\s+/).slice(0, 2).join(' ').toLowerCase(); first2[f2] = (first2[f2] || 0) + 1;
  if (s.hook.length < 70 || s.hook.length > 200) bad.push(`${id}: hook length ${s.hook.length}`);
  if (s.desc.length < 100 || s.desc.length > 300) bad.push(`${id}: desc length ${s.desc.length}`);
  const paras = s.body.split('\n\n'); const words = s.body.split(/\s+/).length;
  if (paras.length !== 5) bad.push(`${id}: ${paras.length} paragraphs`);
  if (words < 240 || words > 310) bad.push(`${id}: ${words} words`);
  if (/[–—]/.test(s.body + s.title + s.hook + s.desc)) bad.push(`${id}: dash char`);
  if (!/\b(20[0-2]\d)\b/.test(s.desc)) bad.push(`${id}: desc has no year 2000-2029`);
});
if (the > 20) bad.push(`${the} titles start with The (max 20)`);
for (const [k, v] of Object.entries(first2)) if (v > 4 && !k.startsWith('how ')) bad.push(`first words "${k}" x${v}`); else if (v > 6) bad.push(`first words "${k}" x${v}`);
console.log(bad.length ? bad.slice(0, 40).join('\n') + `\n${bad.length} problems` : 'ok');
