import { readFileSync } from 'node:fs';
const nn = process.argv[2].padStart(2, '0');
const ins = readFileSync(`.rwork/bd/in${nn}.txt`, 'utf8').split('\n').filter(Boolean).map((l) => l.split(' | '));
const outs = readFileSync(`.rwork/bd/out${nn}.tsv`, 'utf8').split('\n').filter(Boolean).map((l) => l.split('\t'));
const bad = [], seen = new Set();
if (ins.length !== outs.length) bad.push(`count ${outs.length} want ${ins.length}`);
const generic = /^(overview|summary|about the book|what it is|introduction|the big idea|the main idea|book summary|key ideas|about this book)$/i;
ins.forEach((r, i) => {
  const o = outs[i]; if (!o || o[0] !== r[0]) return bad.push(`line ${i + 1}: slug ${o?.[0]} want ${r[0]}`);
  const t = (o[1] || '').trim(), w = t.split(/\s+/).filter(Boolean).length;
  if (w < 2 || w > 4 || t.length > 28) bad.push(`${r[0]}: "${t}" (2-4 words, 28 chars)`);
  if (/[.:;?!"“”–—]|\s-\s/.test(t)) bad.push(`${r[0]}: punctuation "${t}"`);
  if (generic.test(t)) bad.push(`${r[0]}: generic "${t}"`);
  if (t.toLowerCase() === r[1].toLowerCase() || t.toLowerCase() === (r[2] || '').toLowerCase()) bad.push(`${r[0]}: copies title`);
  if (seen.has(t.toLowerCase())) bad.push(`${r[0]}: repeated "${t}"`); seen.add(t.toLowerCase());
});
console.log(bad.length ? bad.slice(0, 40).join('\n') + `\n${bad.length} problems` : `ok (${outs.length})`);
