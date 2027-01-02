import fs from 'node:fs';
let all=[];
for(const f of fs.readdirSync('.').filter(f=>/^p\d+\.js$/.test(f)).sort((a,b)=>a.slice(1,-3)-b.slice(1,-3))){const m=await import('./'+f);all.push(...m.default)}
const EX=new Set('chilean-miners-rescue-2010 tham-luang-cave-rescue-2018 alvarenga-adrift-pacific-2014 aron-ralston-bluejohn-canyon-2003 quecreek-mine-rescue-2002 rana-plaza-survivor-2013 sago-mine-disaster-2006 costa-concordia-survivors-2012 le-joola-ferry-capsize-2002 kursk-submarine-survivors-2000 air-transat-236-glide-2001 soyuz-ms-10-launch-abort-2018 natascha-kampusch-escape-2006 rigopiano-avalanche-survivors-2017 kedarnath-floods-2013 aya-baby-turkey-syria-earthquake-2023 british-airways-flight-38-2008 qantas-flight-32-2010 tilly-smith-phuket-tsunami-2004 elisabeth-revol-nanga-parbat-2018 hurricane-katrina-coast-guard-rescues-2005 us-airways-flight-1549-hudson-2009 cyclone-idai-treetop-rescues-2019'.split(' '));all=all.filter(x=>!EX.has(x.s));const out=[];let bad=0;
for(const x of all){const body=x.b.join('\n\n');const w=body.split(/\s+/).length;if(x.b.length!==5||w<245||w>300){console.log('WC',x.s,x.b.length,w);bad++}
out.push(JSON.stringify({title:x.t,slug:'r02-'+x.s,hook:x.h,desc:x.d,wiki:x.w,body}))}
console.log(all.length,'stories');
if(process.argv[2]==='write')fs.writeFileSync('../r02.jsonl',out.join('\n')+'\n');
