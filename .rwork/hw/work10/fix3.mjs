import fs from 'fs';
const R=[['"Boosters"','"Extra shots called boosters"'],['"Buzz"','"The buzzing bands"'],['"hemoglobin"','"hemoglobin molecule structure"'],['"peristalsis"','"peristalsis gut waves"'],['"hypothalamus"','"hypothalamus brain location"'],
['Children between about two and twelve get motion sickness most.','Children between about two and twelve get motion sickness most.'],
['The hard outside of the tooth','x'],
['Rumbles are a sign that the gut is working, not that something is wrong.','Rumbles are a sign that the gut is working, not that something is wrong. They are normal and nothing to worry about.'],
['You may also rumble after eating, because food is moving.','You may also rumble after eating, because the food is moving along and the gut is busy with it.'],
['A cold pack right after','A cold pack right after'],
['Your tongue, lips, teeth, and throat shape it','Your tongue, lips, teeth, and throat shape it'],
['Fighting back","Brushing removes plaque.','Fighting back","Brushing removes plaque.'],
['Nothing is hurt. Your brain is not actually frozen.','Nothing is hurt. Your brain is not actually frozen, and the whole thing is over very quickly, so there is no need to worry.'],
['Pupils also grow when you see something interesting, or when you feel surprised. They get smaller when you are tired or concentrating. You cannot control it.','Pupils also grow when you see something interesting, or when you feel surprised. They get smaller when you are tired or concentrating. You cannot control it, because it happens on its own.'],
['Brushing removes plaque. Toothpaste with fluoride makes enamel tougher. Spit helps wash away acid. Eating fewer sweets and sweet drinks gives the germs less to eat.','Brushing removes plaque. Toothpaste with fluoride makes enamel tougher. Spit helps wash away acid. Eating fewer sweets and sweet drinks gives the germs less to eat, so fewer holes form.'],
['Many grown-ups drink coffee or tea to wake up. It does not give you energy like food does. So how does a hot drink chase away sleepiness?','Many grown-ups drink coffee or tea to wake up. It does not give you energy like food does, and it has no magic in it. So how does a hot drink chase away sleepiness?'],
['Some people make a loud rumbling noise when they sleep. It can keep the whole house awake. The snorer usually has no idea. What makes that sound?','Some people make a loud rumbling noise when they sleep. It can keep the whole house awake. The snorer usually has no idea it is happening. What makes that sound?'],
['In a quiet classroom, your stomach gives a loud growl. You did not do it on purpose. Everyone hears it. So what is making that noise inside?','In a quiet classroom, your stomach gives a loud growl. You did not do it on purpose, but everyone hears it. So what is making that noise deep inside you?']];
let s=fs.readFileSync('d.mjs','utf8');for(const[a,b]of R)s=s.split(a).join(b);fs.writeFileSync('d.mjs',s);
