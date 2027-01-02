import fs from 'fs';
const l=fs.readFileSync('t-15.new.jsonl','utf8').trim().split('\n').map(JSON.parse);
for(const b of l)for(const c of b.concepts)if(/^(Automate|Ramsey|Behavior over|Cash and|Crashes)/.test(c.t))console.log(c.p)
