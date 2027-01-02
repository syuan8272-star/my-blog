import fs from 'fs';
const f='src/data/concepts/n9-11.jsonl';
let L=fs.readFileSync(f,'utf8').trim().split('\n').map(l=>JSON.parse(l)).filter(c=>c.slug!=='silent-treatment');
const e=(s,o)=>Object.assign(L.find(c=>c.slug===s),o);
e('compersion',{apply:["When a friend wins, say \"I'm so happy for you\" first","Ask to hear the whole story","Notice envy, then name one thing you're glad about","Celebrate small wins in friends' lives"]});
e('rejection-therapy',{ex:"Comely started after being hurt by rejection and made a game of seeking it: ask for a discount, a favour, a lift. Many people said yes, and the \"no\"s stung much less than he feared.",hook:"A 30-day game to get used to hearing \"no\"."});
e('gift-giving-gap',{hook:"The wow gift isn't always the one they love."});
L.push({slug:"warmth-before-competence",name:"Warmth Before Competence",topic:"Social Skills",hook:"People judge if you're friendly before they judge if you're smart.",def:"On meeting someone, we first ask \"are they on my side?\" (warmth) and only then \"are they capable?\" Warmth leads first impressions.",ex:"At a new job you're nervous and push to look sharp, so you barely smile. A coworker who greets everyone warmly, asking about weekends, gets trusted fast, even before showing her skills.",why:"Warmth tells people whether you mean them well. That matters more at first than your skill.",apply:["Smile and use their name when you meet","Ask a friendly question before showing off","Show you're on their side first","Let skills show over time"],wiki:["Stereotype content model","Susan Fiske"],imgq:"friendly handshake office"});
fs.writeFileSync(f,L.map(c=>JSON.stringify(c)).join('\n')+'\n');
