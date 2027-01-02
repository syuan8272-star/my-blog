import fs from 'fs';let s=fs.readFileSync('a.mjs','utf8');
const R=[];
for(const [a,b] of R){if(!s.includes(a))console.log('miss',a);s=s.replace(a,b)}
// extra slides: insert before last slide of given card
const add={
"camera-sensor":[
["Exposure, the waiting time","The shutter opens for a short time to let light in. That time is called exposure. A short time freezes a running dog. A long time lets in more light in the dark, but moving things smear.","fast shutter photograph splash"],
["Adding up the dots","The camera turns the buckets into a grid of colored dots called pixels. More buckets means more pixels, and so more fine detail. A phone sensor is very small, but it may hold many millions of buckets.","digital camera sensor CMOS"]],
"lcd-screen":[
["Why a dark room matters","The backlight shines through even when a dot is closed. A closed gate blocks most light, but not quite all. So the black on an LCD is a very dark gray. A dark room makes the gray easy to see.",""],
["Telling each dot what to do","A chip sends a number to every dot, many times each second. Tiny switches called transistors hold each dot at the right setting. So the screen is like a huge grid of little taps that open and close.","thin film transistor LCD"]],
"video-streaming":[
["Hiding the bumps","If the next piece is slow, the player can ask again, and a missing piece can be resent. The internet is built so that lost bits can be asked for a second time. You rarely notice.",""],
["Talking with the player","Your player tells the company's computers how fast it is receiving pieces. The computers answer with the right size. That back and forth goes on the whole time you watch. It is a quiet chat.",""]],
"laser-printer":[
["Colors come from four drums","A color laser printer repeats the steps four times, once for each toner color: cyan, magenta, yellow and black. Each color is laid on the paper in turn. Together, they mix into all the colors.","color laser printer toner cartridges"],
["Why it needs paper that is dry","Damp paper can curl and clog the printer. Toner is a fine powder and it needs to stay in place until the heat melts it. The rollers take water away from the paper and may make it curl a bit.",""]],
"vr-headset":[
["Hands in the world","Controllers have sensors and small lights that the headset can see. Cameras on the headset watch the lights and find your hands. So when you wave your hand, the hand in the game waves too.","VR controllers"],
["Sounds that move too","The sounds are changed for each ear, so a bird can seem to be up high and to your left. When you turn your head, the sound turns with the world. This makes it feel more real.",""]],
"radio-waves":[["Why it fades far away","Radio waves spread out in every direction, so they get weaker with distance. A radio far away hears only a faint wave. Hills and buildings block and weaken it too. That is why a station fades as you drive.",""]],
"game-controller":[["Lag, the tiny delay","Every step takes a little time, from your thumb to the screen. The whole trip is usually a tiny fraction of a second. Players call any delay lag. Wires are a bit faster than radio.",""]],
"acoustic-guitar":[["Strings of different thickness","A guitar has six strings, thick ones for low notes and thin ones for high notes. Some are plain steel, and the thick ones are wrapped in thin wire. The wrap makes them heavier so they shake slowly.","guitar strings"]],
"piano":[["Soft and loud","A piano is also called a pianoforte, which means soft loud. If you press gently, the hammer moves slowly and hits softly. If you press hard, the hammer hits hard and the note is loud. That was the big idea of the piano.",""]],
"pipe-organ":[["Far away pipes","In a large organ, a long tube of air may link the keys to pipes in faraway places. Today this is often done with wires and electric signals. So a player can sit far from the pipes and still play.",""]],
};
for(const [slug,sl] of Object.entries(add)){
 const i=s.indexOf('["'+slug+'"'); const j=s.indexOf("]]],\n",i)+3;const end=j;
 const blk=s.slice(i,end); const k=blk.lastIndexOf('\n["Putting it all together"');
 if(k<0){console.log('noput',slug);continue}
 const ins=sl.map(x=>'\n'+JSON.stringify(x)+',').join('');
 s=s.slice(0,i)+blk.slice(0,k)+ins+blk.slice(k)+s.slice(end);
}
fs.writeFileSync('a.mjs',s);
