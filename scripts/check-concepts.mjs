/// usage: node scripts/check-concepts.mjs src/data/concepts/<file>.jsonl  — exits 1 on any malformed concept card
import { readFileSync } from 'node:fs';
let bad = 0;
const w = (m) => { console.log(m); bad++; };
const len = (v, a, b) => typeof v === 'string' && v.trim().length >= a && v.length <= b;
for (const f of process.argv.slice(2)) {
  readFileSync(f, 'utf8').split('\n').filter(Boolean).forEach((l, i) => {
    let c; try { c = JSON.parse(l); } catch { return w(`${f}:${i + 1} invalid JSON`); }
    const id = `${f}:${i + 1} ${c.slug}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug || '')) w(`${id} bad slug`);
    const rules = [['name', 3, 60], ['topic', 3, 28], ['hook', 25, 90], ['def', 50, 190], ['ex', 110, 300], ['why', 50, 170], ['imgq', 3, 60]];
    for (const [k, a, b] of rules) if (!len(c[k], a, b)) w(`${id} ${k} length ${c[k]?.length} (want ${a}-${b})`);
    if (!Array.isArray(c.apply) || c.apply.length < 3 || c.apply.length > 4 || c.apply.some((s) => !len(s, 20, 85))) w(`${id} apply: 3-4 strings of 20-85 chars`);
    if (!Array.isArray(c.wiki) || c.wiki.length < 1 || c.wiki.length > 3 || c.wiki.some((s) => typeof s !== 'string' || !s)) w(`${id} wiki: 1-3 article titles`);
    const keys = ['slug', 'name', 'topic', 'hook', 'def', 'ex', 'why', 'apply', 'wiki', 'imgq'];
    if (Object.keys(c).some((k) => !keys.includes(k))) w(`${id} unexpected field`);
  });
}
console.log(bad ? `${bad} problems` : 'ok'); process.exit(bad ? 1 : 0);
