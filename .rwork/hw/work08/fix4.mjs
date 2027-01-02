import fs from 'fs';
const R=(f,a,b)=>{let s=fs.readFileSync(f,'utf8'); if(!s.includes(a)) console.log('MISSING',a); fs.writeFileSync(f,s.replace(a,b));};
R('c1.mjs','"Rainbow","Rainbow"','"Rainbow","Double rainbow"');
R('c1.mjs','"Lightning","Lightning"','"Lightning","Atmospheric electricity"');
R('c2.mjs','How does a thermometer know how hot it is?','How can a glass tube tell you how warm it is outside?');
R('c1.mjs','["Round trip for water"','["Rain, drizzle or shower","Small cloud drops make a light drizzle, and big drops in tall, strong clouds make a heavy shower. Drops bigger than about the width of a pea cannot stay whole and break up as they fall. So raindrops are never very large.","raindrops on window"],\n["Round trip for water"');
