// Usage: node scripts/check-people.mjs file.jsonl ...   (OLD=<dir of original files> also checks every entry matches the original slug/name/role/wiki/imgq)
import { readFileSync, existsSync } from 'node:fs';
import { basename } from 'node:path';
const KEYS = 'hook,imgq,name,ops,role,rise,roots,early,crisis,break,shadow,slug,sub,tl,pb,wiki'.split(',').sort().join();
const bad = [], names = new Set();
let n = 0;
const len = (v, a, b, w, f) => { if (typeof v !== 'string' || v.length < a || v.length > b) bad.push(`${w} ${f} length ${v?.length} (want ${a}-${b}): ${String(v).slice(0, 50)}`); };
const items = (v, cnt, a, b, w, f, label) => {
  if (!Array.isArray(v) || v.length < cnt[0] || v.length > cnt[1]) return bad.push(`${w} ${f} needs ${cnt[0]}-${cnt[1]} items`);
  v.forEach((x, i) => { len(x, a, b, w, `${f}[${i}]`); if (label && !/^[^:]{3,40}: /.test(x)) bad.push(`${w} ${f}[${i}] needs "Label: text"`); });
};
for (const file of process.argv.slice(2)) {
  const old = process.env.OLD && existsSync(process.env.OLD + '/' + basename(file)) ? Object.fromEntries(readFileSync(process.env.OLD + '/' + basename(file), 'utf8').split('\n').filter(Boolean).map((l) => { const o = JSON.parse(l); return [o.slug, o]; })) : null;
  const slugs = new Set();
  readFileSync(file, 'utf8').split('\n').filter(Boolean).forEach((l, i) => {
    let p; try { p = JSON.parse(l); } catch { return bad.push(`${file}:${i + 1} bad JSON`); }
    n++; const w = `${basename(file)}:${i + 1} ${p.slug}`;
    if (Object.keys(p).sort().join() !== KEYS) bad.push(`${w} fields: ${Object.keys(p).sort().join()}`);
    if (names.has(p.slug)) bad.push(`${w} duplicate slug`); names.add(p.slug); slugs.add(p.slug);
    if (old) { const o = old[p.slug]; if (!o) bad.push(`${w} slug not in original`); else for (const k of ['name', 'role', 'imgq', 'wiki']) if (JSON.stringify(o[k]) !== JSON.stringify(p[k])) bad.push(`${w} ${k} changed`); }
    len(p.name, 3, 40, w, 'name'); len(p.role, 3, 42, w, 'role');
    len(p.hook, 50, 150, w, 'hook'); len(p.sub, 25, 80, w, 'sub');
    for (const k of ['roots', 'early', 'break', 'crisis', 'rise']) { const a = p[k] || {}; len(a.era, 2, 24, w, k + '.era'); len(a.title, 12, 60, w, k + '.title'); len(a.body, 230, 410, w, k + '.body'); }
    len(p.ops?.title, 12, 60, w, 'ops.title'); items(p.ops?.items, [3, 3], 80, 150, w, 'ops.items', true);
    len(p.shadow?.title, 12, 60, w, 'shadow.title'); len(p.shadow?.body, 230, 410, w, 'shadow.body');
    len(p.tl?.title, 12, 60, w, 'tl.title'); items(p.tl?.items, [4, 5], 20, 90, w, 'tl.items');
    len(p.pb?.title, 12, 60, w, 'pb.title'); items(p.pb?.items, [3, 3], 60, 130, w, 'pb.items', true);
    if (!Array.isArray(p.wiki) || p.wiki.length < 1 || p.wiki.length > 3) bad.push(`${w} wiki 1-3`);
    if (process.env.IMG && !existsSync(`public/assets/people/${p.slug}.jpg`)) bad.push(`${w} no image`);
  });
  if (old) for (const s of Object.keys(old)) if (!slugs.has(s)) bad.push(`${basename(file)} missing original ${s}`);
}
console.log(bad.join('\n') + (bad.length ? `\n${bad.length} PROBLEMS` : `ALL OK (${n} people)`));
process.exit(bad.length ? 1 : 0);
