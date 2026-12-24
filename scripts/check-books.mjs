// Usage: node scripts/check-books.mjs file.jsonl ...   (OLD=<dir of original batch files> also checks the same books come back, same slug/short/author)
import { readFileSync, existsSync } from 'node:fs';
import { basename } from 'node:path';
const KEYS = 'author,concepts,desc,hook,short,slug,takeaways'.split(',').join();
const bad = []; let n = 0;
const len = (v, a, b, w, f) => { if (typeof v !== 'string' || v.length < a || v.length > b) bad.push(`${w} ${f} length ${v?.length} (want ${a}-${b}): ${String(v).slice(0, 40)}`); };
for (const file of process.argv.slice(2)) {
  const old = process.env.OLD && existsSync(process.env.OLD + '/' + basename(file)) ? Object.fromEntries(readFileSync(process.env.OLD + '/' + basename(file), 'utf8').split('\n').filter(Boolean).map((l) => { const o = JSON.parse(l); return [o.slug, o]; })) : null;
  const slugs = new Set();
  readFileSync(file, 'utf8').split('\n').filter(Boolean).forEach((l, i) => {
    let b; try { b = JSON.parse(l); } catch { return bad.push(`${basename(file)}:${i + 1} bad JSON`); }
    n++; const w = `${basename(file)}:${i + 1} ${b.slug}`;
    if (Object.keys(b).sort().join() !== KEYS) bad.push(`${w} fields: ${Object.keys(b).sort().join()}`);
    if (slugs.has(b.slug)) bad.push(`${w} duplicate slug`); slugs.add(b.slug);
    if (old) { const o = old[b.slug]; if (!o) bad.push(`${w} slug not in original`); else for (const k of ['short', 'author']) if (o[k] !== b[k]) bad.push(`${w} ${k} changed`); }
    len(b.hook, 40, 170, w, 'hook'); len(b.desc, 150, 430, w, 'desc');
    if (!Array.isArray(b.concepts) || b.concepts.length < 5 || b.concepts.length > 10) bad.push(`${w} needs 5-10 concepts`);
    for (const c of b.concepts || []) {
      if (Object.keys(c).sort().join() !== 'e,p,t,x') bad.push(`${w} concept fields: ${Object.keys(c).join()}`);
      len(c.t, 5, 60, w, 'concept.t'); len(c.p, 60, 170, w, `"${c.t}".p`); len(c.e, 190, 340, w, `"${c.t}".e`); len(c.x, 150, 300, w, `"${c.t}".x`);
      const tot = (c.p?.length || 0) + (c.e?.length || 0) + (c.x?.length || 0); if (tot > 700) bad.push(`${w} "${c.t}" p+e+x = ${tot} (max 700, must fit the slide)`);
    }
    if (!Array.isArray(b.takeaways) || b.takeaways.length < 3 || b.takeaways.length > 6) bad.push(`${w} needs 3-6 takeaways`); else b.takeaways.forEach((t, j) => len(t, 30, 140, w, `takeaways[${j}]`));
  });
  if (old) for (const s of Object.keys(old)) if (!slugs.has(s)) bad.push(`${basename(file)} missing original ${s}`);
}
console.log(bad.join('\n') + (bad.length ? `\n${bad.length} PROBLEMS` : `ALL OK (${n} books)`));
process.exit(bad.length ? 1 : 0);
