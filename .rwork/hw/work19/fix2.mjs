import fs from 'fs';let s=fs.readFileSync('a.mjs','utf8');
const R=[
['"Capacitive sensing",[','"Multi-touch",['],
['"Infrared",[','"Light-emitting diode",['],
['"Active noise control",[','"Interference (wave propagation)",['],
['"Fused filament fabrication",[','"RepRap",['],
['"Videotelephony",[','"Videoconferencing",['],
['"Virtual assistant",[','"Speech recognition",['],
['"Raster graphics",[','"Pixel density",['],
['How does a microphone catch your voice?','What makes a microphone hear your voice?'],
['How does a speaker know when you call its name?','What happens when you call a speaker by name?'],
['How does a shiny disc hold music in tiny pits?','What makes a shiny disc hold music in tiny pits?'],
['How does hitting a skin make a boom?','What makes a drum go boom when you hit it?'],
['How does a camera know what to focus on?','What lets a camera know what to focus on?'],
['A small chip inside listens for only the special wake word.','A small chip inside listens for only one special wake word, and nothing more.'],
['"Many gadgets use the same radio space','"Many gadgets use the same radio space'],
];
for(const [a,b] of R){if(!s.includes(a))console.log('miss',a);s=s.replace(a,b)}
fs.writeFileSync('a.mjs',s);
