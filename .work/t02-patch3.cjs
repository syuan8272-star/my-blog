const fs=require("fs");
const F=".work/t-02.new.jsonl";
const rows=fs.readFileSync(F,"utf8").trim().split("\n").map(x=>JSON.parse(x));
const P=[
["the-dip","Three curves: Dip, cul-de-sac, cliff","e","Godin separates the Dip (hard but ends in a payoff), the cul-de-sac (a plateau where effort changes nothing, like a job with no path up) and the cliff (it gets worse until it collapses)."],
["the-dip","Three curves: Dip, cul-de-sac, cliff","x","Persistence pays only in a Dip. In a cul-de-sac or a cliff, persisting is the mistake, so the real skill is telling the three curves apart before you commit years."],
["the-dip","Winners quit fast and without guilt","e","Godin cites Jack Welch's rule at General Electric that a business must be number one or number two in its market, or be fixed, sold or closed, so resources go to winners."],
["the-dip","Winners quit fast and without guilt","x","Resources are limited. Every hour held in a hopeless project is taken from a promising one, so quitting the first is what lets you win the second."],
["the-dip","Be the best in the world","e","Godin explains that a customer who needs a result picks the best option, as with the leading search engine, and defines \"best in the world\" as best for a specific group of people, even a narrow one."],
["the-dip","Be the best in the world","x","Narrowing the market makes top rank reachable. The Dip is what you pass through to earn that position."],
["the-dip","Scarcity creates value","e","Godin notes that expertise gained from long, difficult training, such as in medicine, commands high pay because few people can finish it."],
["the-dip","Scarcity creates value","x","If anyone could do it quickly, anyone would, and prices would fall. The effort others will not spend is exactly what you are being paid for."],
["the-dip","Decide to quit before you start","e","Godin advises deciding beforehand what you will count as a real reason to stop, and what milestone you must hit by when, since decisions made in the pit are clouded by pain and doubt."],
["the-dip","Decide to quit before you start","x","In the Dip, your emotions argue for quitting regardless of the facts. A rule set in advance keeps the decision based on evidence."],
["the-dip","Quit or commit fully","e","Godin says the strongest people either quit a cul-de-sac decisively or commit hard to getting out of the Dip, instead of drifting along half-heartedly with a project that never improves."],
["the-dip","Quit or commit fully","x","Drifting spends effort without ever reaching the payoff or freeing time for something better. A firm choice either way gets you to a result."],
["the-dip","The Dip is where value lives","e","Godin points to long, grinding paths like surgery or law training: most people drop out in the middle, so the few who finish earn the rare reward."],
["i-thought-it-was-just-me","Shame is universal","e","Brown's research drew on interviews with 215 women from many backgrounds. Everyone could describe shame, yet most felt they were the only one, a pattern she says gave the book its title."],
["i-thought-it-was-just-me","Shame Resilience Theory","e","Brown's four elements: recognize shame and its triggers, practice critical awareness about the messages behind it, reach out to others, and speak shame aloud so that it loses power."]
];
for(const [s,t,f,txt] of P){const r=rows.find(r=>r.slug===s);const c=r.concepts.find(c=>c.t===t);if(!c)throw s+t;c[f]=txt}
fs.writeFileSync(F,rows.map(r=>JSON.stringify(r)).join("\n")+"\n");
