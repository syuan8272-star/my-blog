import fs from 'fs';
let out=[];
for (const f of ['a','b','c','d','e','f','g']) out.push(...(await import('./'+f+'.mjs')).default);
const drop=new Set(['mt-gox-collapse-2014','terra-luna-collapse-2022','the-dao-hack-2016','gamestop-short-squeeze-2021','gangnam-style-billion-views-2012','estonia-cyberattacks-2007','li-wenliang-weibo-2020','coincheck-hack-2018','aaron-swartz-jstor-case-2011','wannacry-ransomware-2017','despacito-youtube-record-2017','ashley-madison-breach-2015'].map(x=>'r14-'+x));
out=out.filter(x=>!drop.has(x[1]));
fs.writeFileSync('../r14.jsonl', out.map(([title,slug,hook,desc,wiki,body])=>JSON.stringify({title,slug,hook,desc,wiki,body})).join('\n')+'\n');
console.log(out.length);
