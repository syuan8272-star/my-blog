import { readFileSync } from 'node:fs';
const nn = process.argv[2].padStart(2, '0');
const ins = readFileSync(`.rwork/yr/in${nn}.txt`, 'utf8').split('\n').filter(Boolean).map((l) => l.split(' | ')[0]);
const outs = readFileSync(`.rwork/yr/out${nn}.tsv`, 'utf8').split('\n').filter(Boolean).map((l) => l.split('\t'));
const bad = [];
if (ins.length !== outs.length) bad.push(`count ${outs.length} want ${ins.length}`);
ins.forEach((s, i) => { const o = outs[i]; if (!o || o[0] !== s) return bad.push(`line ${i + 1}: slug ${o?.[0]} want ${s}`); if (!/^-?\d{1,4}$/.test((o[1] || '').trim()) || +o[1] > 2027) bad.push(`${s}: bad year "${o[1]}"`); });
console.log(bad.length ? bad.slice(0, 30).join('\n') + `\n${bad.length} problems` : `ok (${outs.length})`);
