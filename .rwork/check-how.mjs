import { readFileSync, readdirSync, existsSync } from 'node:fs';
const nn = process.argv[2].padStart(2, '0');
const seenSlug = new Set(), seenWiki = new Set(), seenName = new Set();
const load = (p, cb) => { for (const l of readFileSync(p, 'utf8').split('\n').filter(Boolean)) { try { cb(JSON.parse(l)); } catch {} } };
if (existsSync('src/data/how')) for (const f of readdirSync('src/data/how')) load('src/data/how/' + f, (s) => { seenSlug.add(s.slug); seenWiki.add(s.wiki.toLowerCase()); seenName.add(s.name.toLowerCase()); });
for (const f of readdirSync('.rwork/hw').filter((f) => /^h\d\d\.jsonl$/.test(f) && f !== `h${nn}.jsonl`)) load('.rwork/hw/' + f, (s) => { seenSlug.add(s.slug); seenWiki.add(s.wiki.toLowerCase()); seenName.add(s.name.toLowerCase()); });
const p = `.rwork/hw/h${nn}.jsonl`;
if (!existsSync(p)) { console.log('missing file'); process.exit(1); }
const lines = readFileSync(p, 'utf8').split('\n').filter(Boolean);
const bad = [], mine = new Set(), myw = new Set(), mynm = new Set(), sent = {};
if (lines.length !== 50) bad.push(`${lines.length} lines, need 50`);
let longSent = 0, totalSent = 0, nine = 0;
lines.forEach((l, i) => {
  let s; try { s = JSON.parse(l); } catch { bad.push(`line ${i + 1}: bad JSON`); return; }
  const id = s.slug || `line${i + 1}`;
  if (Object.keys(s).join() !== 'slug,name,thing,wiki,slides') bad.push(`${id}: fields/order`);
  if (!new RegExp(`^h${nn}-[a-z0-9-]+$`).test(s.slug) || s.slug.length > 60) bad.push(`${id}: slug format`);
  if (mine.has(s.slug) || seenSlug.has(s.slug)) bad.push(`${id}: duplicate slug`);
  mine.add(s.slug);
  const w = (s.wiki || '').toLowerCase();
  if (!w) bad.push(`${id}: no wiki`); else if (myw.has(w) || seenWiki.has(w)) bad.push(`${id}: wiki "${s.wiki}" already used`);
  myw.add(w);
  const nm = (s.name || '').toLowerCase();
  if (s.name.length < 25 || s.name.length > 80 || !s.name.endsWith('?') || /[–—]/.test(s.name)) bad.push(`${id}: name "${s.name}" (25-80 chars, ends with ?)`);
  if (mynm.has(nm) || seenName.has(nm)) bad.push(`${id}: name already used`);
  mynm.add(nm);
  if (!s.thing || s.thing.length > 40) bad.push(`${id}: thing`);
  if (!Array.isArray(s.slides) || s.slides.length < 5 || s.slides.length > 10) { bad.push(`${id}: ${s.slides?.length} slides (need 5-10)`); return; }
  if (s.slides.length >= 8) nine++;
  const qs = new Set(); let pics = 0;
  s.slides.forEach((d, k) => {
    const last = k === s.slides.length - 1, tag = `${id}#${k + 1}`;
    if (Object.keys(d).join() !== 't,x,q') bad.push(`${tag}: fields`);
    const tw = d.t.trim().split(/\s+/).length;
    if (tw < 2 || tw > 6 || /[:"?–—]/.test(d.t)) bad.push(`${tag}: title "${d.t}"`);
    const xw = d.x.trim().split(/\s+/).length;
    const pic = d.q.trim() !== '';
    if (pic) pics++;
    if (xw < 28 || xw > (pic ? 62 : 90) || d.x.length > (pic ? 350 : 540)) bad.push(`${tag}: text ${xw} words/${d.x.length} chars (${pic ? 'with picture: 28-62 words, 350 chars' : 'no picture: 28-90 words, 540 chars'})`);
    if (pic) { const qw = d.q.trim().split(/\s+/).length; if (qw < 2 || qw > 7) bad.push(`${tag}: q "${d.q}"`); if (qs.has(d.q.toLowerCase())) bad.push(`${tag}: repeated q`); qs.add(d.q.toLowerCase()); }
    if (k === 0 && !d.x.trim().endsWith('?')) bad.push(`${tag}: slide 1 must end with a question`);
    if (last && k > 0 && xw < 45) bad.push(`${tag}: final slide needs 45+ words`);
    if (/[–—]/.test(d.t + d.x)) bad.push(`${tag}: dash char`);
    for (const st of d.x.split(/(?<=[.!?])\s+/)) { const n = st.split(/\s+/).length; totalSent++; if (n > 20) longSent++; const key = st.toLowerCase(); sent[key] = (sent[key] || 0) + 1; }
  });
  if (pics < 2 || s.cover === undefined && false) bad.push(`${id}: only ${pics} slide pictures (need 2+)`);
});
for (const [k, n] of Object.entries(sent)) if (n > 2 && k.split(' ').length > 3) bad.push(`sentence repeated ${n}x: "${k.slice(0, 70)}"`);
if (longSent / totalSent > 0.12) bad.push(`too many long sentences (${longSent}/${totalSent} over 20 words); write for a 5 year old`);
console.log(bad.length ? bad.slice(0, 40).join('\n') + (bad.length > 40 ? `\n...${bad.length} problems` : '') : `ok (${nine} cards with 8+ slides)`);
