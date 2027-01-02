import {readFileSync,writeFileSync} from 'node:fs';
const P=[
["That sounds odd, because how could they tell whether you typed it right? There is a clever trick for that.","That sounds odd. How could they tell whether you typed it right without a copy? What is the clever trick?"],
["Because drawing is a special kind of job, and a special kind of chip does it better.","Drawing is a special kind of job, and a special kind of chip does it better. But why?"],
["Why is a second chip better at this than the main one?","Why is a second chip better at this than the main one?"],
["The plastic cools and gets hard almost at once, so it sticks to the flat bed below. You now have one flat cookie of plastic.","The plastic cools and gets hard almost at once, so it sticks to the flat bed below. You now have one flat cookie of plastic, thin as a coin."],
["a special program may find them, a little like finding an old drawing under a new painting.","a special program may find them. It is a little like finding an old drawing under a new painting, if you scrape off the top."],
["That is how a battery can be used many times.","That is how a battery can be used many times."],
["The battery is full again. Then the water","The battery is full again. Then the water"],
["Then the water can flow down again and do its work, over and over. That is how a battery can be used many times.","Then the water can flow down again and do its work, over and over. That is how a battery can be used many times, day after day."],
["But where does the door lead?","But where does the door lead, and who decides?"],
];
for(const f of ['b1','b2','b3']){let t=readFileSync(`.rwork/hr/work02/${f}.txt`,'utf8');
 for(const [a,b] of P)t=t.split(a).join(b);
 writeFileSync(`.rwork/hr/work02/${f}.txt`,t)}
