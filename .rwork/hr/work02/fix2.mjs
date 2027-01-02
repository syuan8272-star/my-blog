import {readFileSync,writeFileSync} from 'node:fs';
const P=[
["It is like a mail carrier who bins junk","It is like a mail carrier who tosses junk"],
["That is why long and unusual passwords are safer. It is also why using one password everywhere is a bad idea. One leak could open every door.","That is why long and unusual passwords are safer. It is also why using one password everywhere is a bad idea. One leak could open every door."],
// cpu final
["That is also why the tablet gets warm, and slows down, when you open too many apps.","That is also why the tablet gets warm, and slows down, when you open too many apps at once. The chip is just working very hard."],
["That is why the tablet gets warm, and slows down, when you open too many apps.","That is why the tablet gets warm, and slows down, when you open too many apps at once. The chip is just working very hard."],
["It is also why a scuffed code can still open its page.","x"],
["Extra squares repair small damage, which is why a scuffed code can still open its page.","Extra squares repair small damage, which is why a scuffed code can still open its page. Even a torn corner does not stop it."],
["You wear a face unlock","x"],
["The phone makes its own light that only it can see.","The phone makes its own light that only it can see, like a bat that finds its way in the dark."],
["Face unlock turns your face into a list of numbers. Each time, it compares that list with a saved one.","Face unlock turns your face into a list of numbers. Each time, it compares that list with a saved one."],
["After each layer","After each layer"],
["Then it starts to cool.","Then it starts to cool and get hard again, so it holds its shape."],
["Hundreds of layers stack into a solid shape, like a tall pile of very thin pancakes.","Hundreds of layers stack into a solid shape, like a tall pile of very thin pancakes."],
["You say a few words out loud, and a little speaker answers. It can play a song or tell you the weather. But a speaker has no ears like yours. It has only a tiny microphone. So how does it understand what you said?","You say a few words out loud, and a little speaker answers. It can play a song or tell you the weather. But a speaker has no ears like yours. It has only a tiny microphone, about as small as a pea. So how does it understand what you said?"],
["Until it hears that name, it does not send your words anywhere.","Until it hears that name, it does not send your words anywhere. It simply waits and ignores all the chatter in the room."],
["as if someone in the room were chatting.","as if someone in the room were chatting. The whole trip is over before you have finished wondering about it."],
["You type a sentence in one language, and another language comes out. It is often close to what a person would say. But a computer has never lived in a country or made a friend. So how can it know two languages?","You type a sentence in one language, and another language comes out. It is often close to what a person would say. But a computer has never lived in a country, visited a shop or made a friend. So how can it know two languages?"],
["Then the manager starts everything else.","Then the manager starts everything else."],
["A moment later, you see the desktop, as if the stage lights had come on.","A moment later, you see the desktop, as if the stage lights had come on. Now you can pick a program and play."],
["So every click you make helps it do a better job next time.","So every click you make helps it do a better job next time."],
["They are like guards who look inside the bags, and not just at the tickets.","They are like guards who look inside the bags, and not just at the tickets. Those guards catch more, but they are slower."],
["It is like a shop that only opens its door to people who rang the bell first.","It is like a shop that only opens its door to people who rang the bell first."],
["The whole trip is over before","The whole trip is over before"],
["It feels like a window in the wall. How is that possible?","It feels like a window in the wall, with a friend on the other side. Yet there is no glass and no cable between you. How is that possible?"],
["It is like a big sponge squeezed into a small box. How does the phone do that?","It is like a big sponge squeezed into a small box. How does the phone do that?"],
["It is like eating a sandwich while it is still being made. So how can it play before you have it all?","It is like eating a sandwich while it is still being made. So how can it play before you have it all?"],
["Warm gadgets need a breeze | When a laptop does a big job, a fan spins up with a loud whirr. The laptop is not broken. It is trying to stay cool, like you after a run. But why does a computer get hot in the first place?","Warm gadgets need a breeze | When a laptop does a big job, a fan spins up with a loud whirr. The laptop is not broken. It is only trying to stay cool, like you after a long run around the playground. But why does a computer get hot in the first place?"],
["Eight bits together are called a byte. A byte can hold 256 different patterns. That is enough for any letter, number or symbol on a keyboard. So one letter takes one byte, which is like a little row of eight switches.","Eight bits together are called a byte. A byte can hold 256 different patterns. That is enough for any letter, number or symbol on a keyboard. So one letter takes one byte, which is like a little row of eight switches, each one up or down."],
["The pattern for the number sixty five means the capital letter A. So a word is just a row of bytes, each one a number for a letter. Hello is five bytes in a row.","The pattern for the number sixty five means the capital letter A. So a word is just a row of bytes, each one a number for a letter. Hello is five bytes in a row, one for each letter of the word."],
["Then the water can flow down again and do its work, over and over.","Then the water can flow down again and do its work, over and over. That is how a battery can be used many times."],
["On a web page, some words are blue and underlined. When you click one, a new page opens. The word is like a door. You cannot see what is behind it until you open it. But where does the door lead?","On a web page, some words are blue and underlined. When you click one, a new page opens. The word is like a door in a hallway. You cannot see what is behind it until you open it. But where does the door lead?"],
];
for(const f of ['b1','b2','b3']){let t=readFileSync(`.rwork/hr/work02/${f}.txt`,'utf8');
 for(const [a,b] of P){if(b!=='x')t=t.split(a).join(b)}
 writeFileSync(`.rwork/hr/work02/${f}.txt`,t)}
