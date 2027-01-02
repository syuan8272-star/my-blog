const fs=require("fs");
const F=".work/t-02.new.jsonl";
const rows=fs.readFileSync(F,"utf8").trim().split("\n").map(x=>JSON.parse(x));
// [slug, title, field, appended text] ; field "p!" replaces p
const P=[
["healing-the-shame-that-binds-you","The false self","e","He ties it to the adult children of alcoholics he counseled, who often became the family hero or caretaker."],
["healing-the-shame-that-binds-you","Healing through connection and grief","e","He credits fellowships like Alcoholics Anonymous, where people tell the truth to others and stay accepted."],
["the-highly-sensitive-person","Depth of processing","x","It is a trade-off of one system, not a defect: more detail in, more time to sort it."],
["the-highly-sensitive-person","Overarousal","x","Fewer demands often restore their best work immediately."],
["the-highly-sensitive-person","Sensitivity is not introversion","x","Aron's point is that the trait is about processing, not social taste."],
["the-highly-sensitive-person","Relationships and work","e","She notes that a sensitive partner may also catch a loved one's mood before it is spoken."],
["the-highly-sensitive-person","Self-care and downtime","e","She gives examples such as taking a quiet day after a big event, or leaving a party early without guilt, and treating rest as a basic need."],
["the-highly-sensitive-person","Self-care and downtime","x","Planning ahead keeps a sensitive person from learning the limit the hard way."],
["i-thought-it-was-just-me","Shame is universal","e","Brown notes that she began by studying shame in women and that, when she shared her findings, men and women alike wrote to say they recognized it."],
["i-thought-it-was-just-me","Shame versus guilt and humiliation","e","Tangney's studies often used the Test of Self-Conscious Affect, where respondents rate how they would react to imagined scenarios."],
["i-thought-it-was-just-me","Web of unobtainable expectations","e","Brown describes how a woman might be told to be a perfect mother and also a tireless worker, nice yet assertive, and always attractive."],
["i-thought-it-was-just-me","Twelve shame categories","x","Seeing the categories also shows that few people feel shame in only one of them."],
["i-thought-it-was-just-me","Shame Resilience Theory","e","Brown found that women who showed resilience scored high on all four elements, and she describes the women who most often rebuilt trust."],
["i-thought-it-was-just-me","Shame Resilience Theory","x","Together they replace secrecy with connection, which is the opposite of what shame demands."],
["rethinking-positive-thinking","Fantasy is not expectation","x","A strong expectation stays tied to past results and so tells you whether to work, which a fantasy never does."],
["rethinking-positive-thinking","Mental contrasting","e","Her studies spanned domains such as health, schoolwork and relationships, so the effect was not specific to one task."],
["rethinking-positive-thinking","Contrast tells you which goals to chase","e","So a person who doubted she could master a skill would feel less obliged to chase it, which Oettingen sees as healthy."],
["rethinking-positive-thinking","Contrast tells you which goals to chase","x","Positive thinking alone pushes you toward every wish. Contrasting also gives you permission to stop."],
["rethinking-positive-thinking","The obstacle is usually inside you","e","In her own WOOP examples the obstacles are typically feelings such as laziness, worry about being judged, or the urge to check a phone, not outside events."],
["rethinking-positive-thinking","The obstacle is usually inside you","x","External problems are usually beyond your control. Naming your own pattern gives you a concrete target for an if-then plan, such as pausing before reaching for the phone."],
["rethinking-positive-thinking","If-then plans beat good intentions","p!","Linking a situation to a response, \"if X happens, then I do Y\", makes you act on cue."],
["rethinking-positive-thinking","WOOP in five minutes","e","The students also reported better self-discipline, and Oettingen has since tested the method with patients, dieters and schoolchildren."],
["rethinking-positive-thinking","WOOP in five minutes","x","The four steps make the process portable. Anyone can run it quickly on a wish, a worry or a habit without coaching, and repeat it until it becomes reflex."],
["the-dip","The Dip is where value lives","e","Godin points to long, grinding paths like surgery or law training: most people drop out in the middle, so the few who finish earn."],
["the-dip","Three curves: Dip, cul-de-sac, cliff","e","His examples include a job where you plateau for years (cul-de-sac) and a business sliding toward ruin (cliff), set beside the Dip of learning a hard skill."],
["the-dip","Three curves: Dip, cul-de-sac, cliff","x","The point is to know which curve you are on. Persistence pays only in a Dip, and in a cul-de-sac or a cliff, persisting is the mistake. Telling them apart is the real skill."],
["the-dip","Winners quit fast and without guilt","e","He uses it to argue that a business that cannot become the best in its niche should be dropped early so resources can go to the one that can."],
["the-dip","Winners quit fast and without guilt","x","Resources are limited. Every hour held in a hopeless project is taken from a promising one, so quitting the first is what lets you win the second. Guilt is just a cost of delay."],
["the-dip","Be the best in the world","e","Godin explains that a customer who needs a result picks the best option, as with the leading search engine, and defines \"best in the world\" as best for a specific group of people, even a narrow one."],
["the-dip","Be the best in the world","x","Narrowing the market makes top rank reachable. The Dip is what you pass through to earn that position, and the smaller the field, the likelier you are to be the best in it."],
["the-dip","Scarcity creates value","e","Godin notes that expertise gained from long, difficult training, such as in medicine, commands high pay because few people can finish it, and the same logic applies to reputation and trust."],
["the-dip","Scarcity creates value","x","If anyone could do it quickly, anyone would, and prices would fall. The effort others will not spend is exactly what you are being paid for."],
["the-dip","Decide to quit before you start","e","Godin advises deciding beforehand what you will count as a real reason to stop, and what milestone you must hit by when, since decisions made in the pit are clouded by pain and doubt."],
["the-dip","Decide to quit before you start","x","In the Dip, your emotions argue for quitting regardless of the facts. A rule set in advance keeps the decision based on evidence, so you quit only if the facts say so."],
["the-dip","Quit or commit fully","e","Godin says the strongest people either quit a cul-de-sac decisively or commit hard to getting out of the Dip, instead of drifting along half-heartedly with a project that never improves."],
["the-dip","Quit or commit fully","x","Drifting spends effort without ever reaching the payoff or freeing time for something better. A firm choice either way gets you to a result."]
];
for(const [s,t,f,txt] of P){const r=rows.find(r=>r.slug===s);const c=r.concepts.find(c=>c.t===t);if(!c)throw s+t;
 if(f==="p!")c.p=txt; else if(txt.length>100&&["the-dip"].includes(s)&&(f==="e"||f==="x")&&txt.startsWith(txt.split(" ")[0])&&false)c[f]=txt; else c[f]=(P.full&&0)||c[f]+" "+txt}
fs.writeFileSync(F,rows.map(r=>JSON.stringify(r)).join("\n")+"\n");
