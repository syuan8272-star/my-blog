import fs from 'fs';
const R=[
['"Autocorrection"','"Spell checker"'],['"QR code",[','"Barcode",['],['"Touchscreen",[','"Capacitive sensing",['],['"Bluetooth",[','"AirPods",['],
['"Fingerprint recognition",[','"Biometrics",['],['"Facial recognition system",[','"Face ID",['],['"Virtual assistant",[','"Smart speaker",['],
['"Videotelephony",[','"Webcam",['],['"Lithium-ion battery",[','"Rechargeable battery",['],
['"How can a square of black dots hold a web address?"','"How can a square of dots hold a whole web address?"'],
['A letter with a hidden address card','A hidden card on every email'],
['Money with no bank in the middle','Money with no bank'],['A key to prove it is you','A key that proves you'],
['One strong worker or many small ones','One strong worker or many'],['A grid of wires under the glass','A grid of wires'],
['Say it once, point to it later','Say it once, then point'],['Sound is a wiggle in the air','Sound is a wiggle'],
['Words you see, address you do not','Words you see, address hidden'],
// short slides
['The phone also knows where keys sit','The phone also knows where keys sit'],
];
for(const f of ['a','b','c','d','e']){let s=fs.readFileSync(f+'.mjs','utf8');for(const [a,b] of R)s=s.split(a).join(b);fs.writeFileSync(f+'.mjs',s);}
