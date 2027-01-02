import { readFileSync, writeFileSync } from 'node:fs';
export const apply=(files,pairs)=>{const src={};for(const f of files)src[f]=readFileSync(f,'utf8');let miss=0;
for(const [o,n] of pairs){let hit=false;for(const f of files){if(src[f].includes(o)){src[f]=src[f].replace(o,n);hit=true;break}}if(!hit){miss++;console.log('MISS',o.slice(0,50))}}
for(const f of files)writeFileSync(f,src[f]);console.log('applied',pairs.length-miss,'/',pairs.length)};
