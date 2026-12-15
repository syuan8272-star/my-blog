// Usage: node scripts/check-cards.mjs [file.jsonl ...]   (no args = every lessons/*.jsonl)
// Validates card shape per x.t, that reveal images exist, and that fronts are unique across ALL lesson files.
// Exits 1 if any error. Only lines of the files you pass are validated; uniqueness is checked against everything.
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url).pathname;
const dir = root + 'src/data/lessons/';
const TOPICS = ['science', 'tech', 'mind', 'thinking', 'health', 'money', 'work', 'history'];
const all = readdirSync(dir).filter((f) => f.endsWith('.jsonl')).sort();
const targets = process.argv.length > 2 ? process.argv.slice(2).map((p) => p.split('/').pop()) : all;

const seen = new Map(); // normalised front -> where
let errs = 0, n = 0;
const bad = (f, i, m) => { errs++; if (errs <= 60) console.log(`${f}:${i + 1} ${m}`); };
const str = (v, min = 1) => typeof v === 'string' && v.trim().length >= min;
const stats = {};

for (const f of all) {
  const lines = readFileSync(dir + f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (!line.trim()) return;
    let d;
    try { d = JSON.parse(line); } catch { return targets.includes(f) && bad(f, i, 'invalid JSON'); }
    const key = String(d.front).toLowerCase().replace(/\s+/g, ' ').trim();
    if (seen.has(key) && targets.includes(f)) bad(f, i, `duplicate front (also ${seen.get(key)}): ${d.front.slice(0, 50)}`);
    if (!seen.has(key)) seen.set(key, `${f}:${i + 1}`);
    if (!targets.includes(f)) return;
    n++;
    const x = d.x || {}, t = x.t;
    stats[t] = (stats[t] || 0) + 1;
    if (!TOPICS.includes(d.topic)) bad(f, i, 'bad topic ' + d.topic);
    if (!str(d.sub) || !str(d.front, 4) || !str(d.back, 4)) bad(f, i, 'missing sub/front/back');
    if (/—|–/.test(line)) bad(f, i, 'em/en dash (use commas, colons or full stops)');
    if (/\{[01]\}|TODO|lorem/i.test(line)) bad(f, i, 'placeholder text');
    if (t === 'shift') { if (!str(x.before) || !str(x.after)) bad(f, i, 'shift needs before/after'); }
    else if (t === 'truth') { if (typeof x.ok !== 'boolean') bad(f, i, 'truth needs boolean ok'); else if (!d.back.startsWith(x.ok ? 'Truth' : 'Myth') && !(x.ok && d.back.startsWith('True'))) bad(f, i, 'truth back must start with "Truth"/"True" (ok:true) or "Myth" (ok:false)'); }
    else if (t === 'branch') {
      if (!Array.isArray(x.go) || x.go.length < 2 || x.go.length > 3 || x.go.some((g) => !str(g.c) || !str(g.r))) bad(f, i, 'branch needs 2-3 go {c,r}');
      else if (!Number.isInteger(x.best) || x.best < 0 || x.best >= x.go.length) bad(f, i, 'branch best out of range');
    } else if (t === 'chat') {
      if (!Array.isArray(x.lines) || x.lines.length < 3 || x.lines.length > 6 || x.lines.some((l) => !/^[A-Z][A-Za-z]*: \S/.test(l))) bad(f, i, 'chat lines must be "Name: text", 3-6 of them');
      if (!Array.isArray(x.opts) || x.opts.length !== 4 || new Set(x.opts).size !== 4 || x.opts.some((o) => !str(o))) bad(f, i, 'chat needs 4 distinct opts (correct first)');
    } else if (t === 'spot') {
      if (!str(x.ex, 10)) bad(f, i, 'spot needs ex');
      if (!Array.isArray(x.opts) || x.opts.length !== 4 || new Set(x.opts).size !== 4 || x.opts.some((o) => !str(o))) bad(f, i, 'spot needs 4 distinct opts (correct first)');
    } else if (t === 'reveal') {
      if (!str(x.more, 20)) bad(f, i, 'reveal needs more');
      if (!x.img && !x.gif) bad(f, i, 'reveal MUST have img or gif');
      if (!str(x.alt, 8)) bad(f, i, 'reveal needs alt text');
      if (x.img && !(existsSync(`${root}assets/images/${x.img}-480.jpg`) && existsSync(`${root}assets/images/${x.img}-800.jpg`))) bad(f, i, 'missing image files for ' + x.img);
      if (x.gif && !existsSync(`${root}assets/gifs/${x.gif}.gif`)) bad(f, i, 'missing gif ' + x.gif);
    } else bad(f, i, 'unknown x.t ' + t);
  });
}
console.log(`${n} cards checked`, JSON.stringify(stats), errs ? `${errs} ERRORS` : 'OK');
process.exit(errs ? 1 : 0);
