import { readFileSync } from 'node:fs';
const nn = process.argv[2];
const ins = []; for (const l of readFileSync(`.rwork/st/in${nn}.txt`, 'utf8').split('\n')) { if (l.startsWith('## ')) ins.push({ slug: l.slice(3).split(' | ')[0], title: l.slice(3).split(' | ').slice(1).join(' | '), n: 0 }); else if (/^\d+: /.test(l)) ins[ins.length - 1].n++; }
const outs = readFileSync(`.rwork/st/out${nn}.tsv`, 'utf8').split('\n').filter(Boolean).map((l) => l.split('\t'));
const bad = [];
if (ins.length !== outs.length) bad.push(`stories ${outs.length} want ${ins.length}`);
const generic = /^(background|introduction|conclusion|more details|the story continues|aftermath|epilogue|the end|overview|summary|context|the beginning)$/i;
ins.forEach((s, i) => {
  const o = outs[i]; if (!o || o[0] !== s.slug) return bad.push(`story ${i + 1}: slug ${o?.[0]} want ${s.slug}`);
  const ts = o.slice(1).map((t) => t.trim());
  if (ts.length !== s.n) bad.push(`${s.slug}: ${ts.length} titles want ${s.n}`);
  const seen = new Set();
  ts.forEach((t, k) => {
    const w = t.split(/\s+/).filter(Boolean).length;
    if (w < 2 || w > 5 || t.length > 32) bad.push(`${s.slug}#${k + 1}: "${t}" (2-5 words, 32 chars)`);
    if (/[.:;?!"“”–—]|\s-\s/.test(t)) bad.push(`${s.slug}#${k + 1}: punctuation "${t}"`);
    if (generic.test(t)) bad.push(`${s.slug}#${k + 1}: generic "${t}"`);
    if (t.toLowerCase() === s.title.toLowerCase()) bad.push(`${s.slug}#${k + 1}: copies story title`);
    if (seen.has(t.toLowerCase())) bad.push(`${s.slug}#${k + 1}: repeated "${t}"`); seen.add(t.toLowerCase());
  });
});
console.log(bad.length ? bad.slice(0, 40).join('\n') + `\n${bad.length} problems` : `ok (${outs.length} stories)`);
