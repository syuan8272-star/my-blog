import a from './a.mjs'; import b from './b.mjs'; import { rep, drop } from './c.mjs'; import ap from './ap.mjs'; import { writeFileSync } from 'node:fs';
const d = [...a, ...b].filter((p) => !drop.includes(p[0])).concat(rep); d.forEach((p) => p[5].forEach((s, i) => { const k = p[0] + '#' + (i + 1); if (ap[k]) s[1] += ap[k]; }));
console.log(d.length);
writeFileSync('/Users/syuan8272/Desktop/my-blog/.rwork/pl/p09.jsonl', d.map(([s, name, country, hook, wiki, sl]) => JSON.stringify({ slug: 'p09-' + s, name, country, hook, wiki, slides: sl.map(([t, x, q]) => ({ t, x, q })) })).join('\n') + '\n');
