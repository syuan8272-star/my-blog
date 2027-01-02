import { readFileSync, writeFileSync } from 'node:fs';
const add = {
 'h18-candle-flame': ['Why a flame points up','Hot gas is lighter than the cooler air around it, so it rises. The flame stretches upward for this reason. In a space station there is no up or down for the hot gas, so a candle flame there is a small round ball.','candle flame space'],
 'h18-rainbow': ['Other bows','A garden hose spray in the sun makes a small rainbow too. So does the mist of a waterfall. You can even see one as a full circle from a plane. Rainbows made by the moon are faint and look white.','waterfall mist rainbow'],
 'h18-mirror': ['Curved mirrors','A spoon is a curved mirror. The inside of the bowl shows you upside down and big. The back shows you small and the right way up. Car side mirrors and funhouse mirrors bend the picture in the same way.','funhouse mirror'],
 'h18-battery': ['Volts and amps','A battery has a push, measured in volts. A small round battery pushes with 1.5 volts. A car battery pushes with 12. How much flows depends on the wire or bulb you join. A thin path lets less flow.','AA batteries'],
};
const p = '../h18.jsonl';
const out = readFileSync(p,'utf8').split('\n').filter(Boolean).map(l=>{const s=JSON.parse(l);const a=add[s.slug];if(a)s.slides.splice(s.slides.length-1,0,{t:a[0],x:a[1],q:a[2]});return JSON.stringify(s)});
writeFileSync(p,out.join('\n')+'\n');
