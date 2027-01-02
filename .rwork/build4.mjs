import a from './p04a.mjs'; import b from './p04b.mjs'; import p1 from './p04p1.mjs'; import p2 from './p04p2.mjs'; import {writeFileSync} from 'node:fs';
const P={...p1,...p2}; const fix={'st-peters-basilica':{country:'Vatican City, Vatican City'}};
const all=[...a,...b];
writeFileSync('pl/p04.jsonl',all.map(([s,name,country,hook,wiki,sl])=>{
 const px=P[s]; if(!px||px.length!==sl.length) throw new Error('patch '+s);
 if(s==='burgos-cathedral') hook="A lace-like Gothic cathedral on the Camino de Santiago holds the tomb of El Cid, the medieval hero of Castile.";
 if(s==='st-peters-basilica') country='Vatican City, Italy';
 return JSON.stringify({slug:'p04-'+s,name,country,hook,wiki,slides:sl.map(([t,x,q],i)=>({t:t==='Nearby: The Galleria'?'Nearby the Galleria':t,x:px[i],q:s==='church-of-the-savior-on-blood'&&i==2?'Church of the Savior on Blood reflection':q}))})}).join('\n')+'\n');
