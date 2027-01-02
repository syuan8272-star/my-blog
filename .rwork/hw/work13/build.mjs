import { writeFileSync } from 'node:fs';
const all = [];
const drop=new Set(['vending-machine','cheque','cash-register','pawn-shop']);
for (const b of ['b1','b2','b3','b4','b5']) { const m = await import(`./${b}.mjs`); all.push(...m.default.filter(c=>!drop.has(c[0]))); }
const out = all.map(([slug,name,thing,wiki,sl]) => JSON.stringify({slug:'h13-'+slug,name,thing,wiki,slides:sl.map(([t,x,q])=>({t,x,q}))}));
writeFileSync('.rwork/hw/h13.jsonl', out.join('\n')+'\n');
console.log(out.length);
