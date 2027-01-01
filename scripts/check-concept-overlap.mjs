// usage: node scripts/check-concept-overlap.mjs src/data/concepts/<file>.jsonl ...
// Compares every card in the given files against EVERY OTHER card in src/data/concepts (existing + other agents' files):
// same slug, same normalised name, same alias in (parentheses), or near-identical name words.
import { readFileSync, readdirSync } from 'node:fs';
import { basename } from 'node:path';
const D = new URL('../src/data/concepts/', import.meta.url).pathname;
const strip = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&amp;/g, 'and');
const stop = new Set('the a an of and in to for on vs versus effect bias law rule principle method technique model theory fallacy paradox'.split(' '));
const norm = (s) => strip(s).replace(/\(.*?\)/g, '').replace(/[^a-z0-9]/g, '');
const words = (s) => new Set(strip(s).replace(/\(.*?\)/g, ' ').split(/[^a-z0-9]+/).filter((w) => w && !stop.has(w) && !/^[0-9]+$/.test(w)));
const keys = (c) => [norm(c.name), c.slug.replace(/-/g, ''), ...[...strip(c.name).matchAll(/\((.*?)\)/g)].map((m) => norm(m[1]))].filter((k) => k.length > 3);
const mine = process.argv.slice(2).map((f) => basename(f));
const all = [];
for (const f of readdirSync(D).filter((f) => f.endsWith('.jsonl'))) for (const l of readFileSync(D + f, 'utf8').split('\n').filter(Boolean)) { try { all.push({ f, c: JSON.parse(l), k: null }); } catch {} }
for (const a of all) { a.k = new Set(keys(a.c)); a.w = words(a.c.name); }
let bad = 0;
for (const a of all) {
  if (!mine.includes(a.f)) continue;
  for (const b of all) {
    if (a === b) continue;
    if (mine.includes(b.f) && b.f > a.f) continue; // report pairs inside my files once
    if (mine.includes(b.f) && b.f === a.f && all.indexOf(b) > all.indexOf(a)) continue;
    const shared = [...a.k].find((k) => b.k.has(k));
    let near = false;
    if (a.w.size && b.w.size) { const i = [...a.w].filter((w) => b.w.has(w)).length; near = i >= 2 && i / Math.min(a.w.size, b.w.size) >= 0.85; }
    if (shared || near) { console.log(`OVERLAP ${a.f}: "${a.c.name}"  ~  ${b.f}: "${b.c.name}"${shared ? '' : '  (near-identical words)'}`); bad++; }
  }
}
console.log(bad ? `${bad} overlaps` : 'no overlaps'); process.exit(bad ? 1 : 0);
