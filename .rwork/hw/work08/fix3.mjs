import fs from 'fs';
const R=(f,a,b)=>{let s=fs.readFileSync(f,'utf8'); if(!s.includes(a)) console.log('MISSING',a); fs.writeFileSync(f,s.replace(a,b));};
R('c1.mjs','"Axial tilt"','"Solstice"');
R('c3.mjs','The snowflakes begin falling toward the ground.','The snowflakes begin falling toward the ground, and it looks like an ordinary snowfall so far.');
R('c4.mjs','How can we measure how much water the air holds? A small gadget can do it.','A small gadget can do it. How can it measure how much water the air holds?');
