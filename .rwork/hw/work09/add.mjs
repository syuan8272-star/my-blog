import { readFileSync, writeFileSync } from 'node:fs';
const p='../h09.jsonl';
const l=readFileSync(p,'utf8').trim().split('\n').map(JSON.parse);
const add={
'h09-meteor':{t:'Meteorites on the ground',x:'Now and then a rock is big enough to survive the fall. It slows down in the air and cools, and lands as a cold stone. A rock that reaches the ground is called a meteorite. Some are made of iron, and a magnet will stick to them.',q:'iron meteorite'},
'h09-dunes':{t:'Ripples on the dune',x:'Look closely at dune sand and you will see small ripples, like waves on a pond. The wind makes them, because it bounces grains along in small hops. Big grains stay behind in the crests, while the small ones fly farther.',q:'sand ripples close up'},
};
const out=l.map(s=>{const a=add[s.slug];if(a)s.slides.splice(s.slides.length-1,0,a);return JSON.stringify(s)});
writeFileSync(p,out.join('\n')+'\n');
