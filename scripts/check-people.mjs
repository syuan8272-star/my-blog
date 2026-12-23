// Usage: node scripts/check-people.mjs src/data/people/x.jsonl ...   (format + length limits so every slide fits the frame; overlap vs ALL files in src/data/people)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const dir = new URL('../src/data/people/', import.meta.url).pathname;
const mine = process.argv.slice(2).map((f) => f.split('/').pop());
const keys = new Map(); // name/slug -> file
for (const f of readdirSync(dir).filter((f) => f.endsWith('.jsonl') && !mine.includes(f)))
  for (const l of readFileSync(dir + f, 'utf8').split('\n').filter(Boolean)) { try { const r = JSON.parse(l); keys.set(norm(r.name), f); keys.set(norm(r.slug.replace(/-/g, ' ')), f); } catch {} }
const bad = [], own = new Set(); let n = 0;
const rng = (s, a, b, w) => (typeof s !== 'string' || s.length < a || s.length > b) && bad.push(`${w}: length ${s?.length} not ${a}-${b}`);
for (const file of process.argv.slice(2)) {
  readFileSync(file, 'utf8').split('\n').filter(Boolean).forEach((l, i) => {
    let r; const at = `${file.split('/').pop()}:${i + 1}`;
    try { r = JSON.parse(l); } catch { return bad.push(`${at} bad JSON`); }
    n++; const w = (x) => `${at} ${r.slug} ${x}`, B = (s, a, b, x) => rng(s, a, b, w(x));
    const ks = Object.keys(r).sort().join();
    if (ks !== 'arc,hook,imgq,name,pb,role,slug,sub,tl,wiki') bad.push(w('fields: ' + ks));
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.slug || '')) bad.push(w('slug'));
    B(r.name, 3, 40, 'name'); B(r.role, 3, 42, 'role'); B(r.hook, 50, 130, 'hook'); B(r.sub, 25, 75, 'sub'); B(r.imgq, 3, 60, 'imgq');
    if (!Array.isArray(r.wiki) || r.wiki.length < 1 || r.wiki.length > 3) bad.push(w('wiki 1-3 titles'));
    if (!Array.isArray(r.arc) || r.arc.length !== 5) bad.push(w('arc must have 5'));
    else r.arc.forEach((a, k) => { if (Object.keys(a).sort().join() !== 'body,era,title') bad.push(w(`arc${k} fields`)); B(a.era, 2, 24, `arc${k}.era`); B(a.title, 12, 52, `arc${k}.title`); B(a.body, 150, 330, `arc${k}.body`); });
    if (!r.tl || !Array.isArray(r.tl.items) || r.tl.items.length !== 4) bad.push(w('tl needs 4 items')); else { B(r.tl.title, 12, 52, 'tl.title'); r.tl.items.forEach((x, k) => B(x, 25, 95, `tl${k}`)); }
    if (!r.pb || !Array.isArray(r.pb.items) || r.pb.items.length !== 3) bad.push(w('pb needs 3 items')); else { B(r.pb.title, 12, 52, 'pb.title'); r.pb.items.forEach((x, k) => { B(x, 45, 120, `pb${k}`); if (!/^[^:]{3,40}: /.test(x)) bad.push(w(`pb${k} must start "Short lesson: explanation"`)); }); }
    const k1 = norm(r.name || ''), k2 = norm((r.slug || '').replace(/-/g, ' '));
    for (const k of [k1, k2]) { if (own.has(k) && k === k1) bad.push(w('duplicate inside your files')); if (keys.has(k)) bad.push(w(`OVERLAP with ${keys.get(k)}`)); }
    own.add(k1); own.add(k2);
    if (process.env.IMG && !existsSync(new URL(`../public/assets/people/${r.slug}.jpg`, import.meta.url).pathname)) bad.push(w('no image yet'));
  });
}
console.log(bad.length ? bad.join('\n') : `ALL OK (${n} people)`);
process.exit(bad.length ? 1 : 0);
