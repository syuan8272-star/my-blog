import { readFileSync, writeFileSync } from 'node:fs';
const R = [
['"Automated teller machine"','"Cash machine"'],['"Banknote",[','"Paper money",['],['"Coin",[','"Mint (facility)",['],['"Lottery",[','"Powerball",['],
['Often a flurry of bids comes in the last seconds.','Often a flurry of bids comes in the last few seconds. Some people wait on purpose.'],
['They update those accounts as messages pass through.','They update those accounts as messages pass through. It all happens inside computers.'],
['It saves you from owing a big bill later.','x'],
['Seeing them side by side shows where the money goes.','x'],
['The amount depends on how much you earn and the local rules.','x'],
['When you work, your boss promises a wage, such as twenty coins an hour. But the money in your account is less. Where does the rest go?','When you work, your boss promises a wage, such as twenty coins an hour. But the money that lands in your account is less than you expected. Where does the rest go?'],
['They pay a fee. They promise to give the same number of shares back later.','x'],
['They pay a fee.','They pay a small fee for this.'],
['They now hold the cash. But they still owe those shares to the lender.','They now hold the cash. But they still owe those same shares back to the lender.'],
['That is their profit, before fees.','That is their profit, before fees and other costs are taken off.'],
['A bank run happens when many customers try to take out their money at once. Even a healthy bank can struggle. Why can a crowd cause trouble?','A bank run happens when many customers try to take out their money at once. Even a healthy bank can struggle when this happens. Why can a crowd cause so much trouble?'],
['These tricks are hard and costly for a faker to copy well.','x'],
['because a normal printer cannot go that fine.','because a normal printer cannot go that fine. Use a magnifying glass to see it.'],
['Many connect to shared ATM networks to make up for this.','x'],
['Credit unions tend to be smaller than big banks. They may have fewer branches and fewer apps.','Credit unions tend to be smaller than big banks. They may have fewer branches and fewer apps to use. Some are limited to people who live nearby.'],
['Compare the costs before choosing one.','Compare the costs before choosing one, because they differ a lot from firm to firm.'],
];
for (const f of ['b1','b2','b3','b4','b5']) { let s = readFileSync(f+'.mjs','utf8'); for (const [a,b] of R) if (b!=='x') s = s.split(a).join(b); writeFileSync(f+'.mjs', s); }
