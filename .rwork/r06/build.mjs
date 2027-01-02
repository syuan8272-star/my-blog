import a from './a.mjs'; import b from './b.mjs'; import c from './c.mjs'; import d from './d.mjs'; import e from './e.mjs'; import f from './f.mjs'; import g from './g.mjs';
import fs from 'fs';
const drop=/human-genome|hwang|he-jiankui|philae|huygens|floresiensis|curiosity|new-horizons|wakefield|kariko|chelyabinsk|hayabusa|osiris|rinderpest|antikythera|opportunity|naledi|giant-squid|ingenuity|phoenix|juno|messenger/;
const all=[...a,...b,...c,...d,...e,...f].filter(s=>!drop.test(s[1])).concat(g);
fs.writeFileSync('../r06.jsonl', all.map(([title,slug,hook,desc,wiki,body])=>JSON.stringify({title,slug,hook,desc,wiki,body:body.join('\n\n')})).join('\n')+'\n');
