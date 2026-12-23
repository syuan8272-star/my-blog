/// usage: node scripts/check-stories.mjs src/data/stories/<file>.jsonl  — exits 1 on any malformed story
import { readFileSync } from 'node:fs';
let bad = 0;
const w = (m) => { console.log(m); bad++; };
for (const f of process.argv.slice(2)) {
  readFileSync(f, 'utf8').split('\n').filter(Boolean).forEach((l, i) => {
    let s; try { s = JSON.parse(l); } catch { return w(`${f}:${i + 1} invalid JSON`); }
    const id = `${f}:${i + 1} ${s.slug}`;
    for (const k of ['slug', 'hook', 'desc', 'wiki', 'body']) if (!s[k] || typeof s[k] !== 'string') w(`${id} missing ${k}`);
    if (!/^\d\d-[a-z0-9-]+$/.test(s.slug || '')) w(`${id} bad slug (want NN-kebab-name)`);
    if ((s.hook || '').length < 60 || s.hook.length > 190) w(`${id} hook length ${s.hook?.length} (want 60-190)`);
    if ((s.desc || '').length < 150 || s.desc.length > 300) w(`${id} desc length ${s.desc?.length} (want 150-300)`);
    const n = (s.body || '').split('\n\n').length, len = (s.body || '').length;
    if (n < 4 || n > 7) w(`${id} body has ${n} paragraphs (want 4-7)`);
    if (len < 1200 || len > 1900) w(`${id} body length ${len} (want 1200-1900)`);
  });
}
console.log(bad ? `${bad} problems` : 'ok'); process.exit(bad ? 1 : 0);
