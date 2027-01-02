import { readFileSync, writeFileSync } from 'node:fs';
const R = [
['"calendar"','"calendar page dates"'],['"snowball"]','"rolling snowball"]'],['"hourglass"','"hourglass sand"'],['"goldsmith"','"goldsmith working"'],['"calculator"','"pocket calculator"'],['"scoreboard"','"sports scoreboard"'],['"invoice"','"business invoice"'],['"receipt"]','"shop receipt printed"]'],['"microprinting"','"banknote micro printing"'],['"investor"]','"investor looking laptop"]'],
['["Release",','["Handing it over",'],['["Fees",','["Yearly fees",'],['["Safety",','["Deposit safety",'],['["Limits",','["Some limits",'],['["Settling",','["Settling up",'],
['It is like a tiny safety net behind','It is like a tiny safety net behind'],
['People trust that their bank has a backstop behind it.','People trust that their bank has a backstop behind it, ready if a shock hits.'],
['Sensors check and count them so the right amount comes out.','Sensors check and count them so the right amount comes out every time, with no mistakes.'],
['Some cards are never used fully, and the shop keeps that value.','x'],
['The chip. ','x'],
['Then the shop gets a message to hand over the goods.','Then the shop gets a message to hand over the goods, and you can walk away with them.'],
['Often, the seller sets a secret lowest price, and the item is not sold if bids stay under it.','x'],
['They use shared networks built for this. Each message names the sender, receiver and amount.','x'],
['Banks later square up their totals.','x'],
['The bank lowers your balance','x'],
];
const M={
 'b2':[['Each bank keeps','x']],
};
for (const f of ['b1','b2','b3','b4','b5']) { let s = readFileSync(f+'.mjs','utf8'); for (const [a,b] of R) if (b!=='x') s = s.split(a).join(b); writeFileSync(f+'.mjs', s); }
