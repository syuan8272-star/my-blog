import fs from 'fs';
const add={
cpu:['a','Bigger numbers from small steps','A processor only knows simple steps, like add and compare. Yet it can play a movie. It does this by doing a huge number of simple steps, in the right order. Like building a big castle out of small bricks, each brick is easy.','Lego bricks castle'],
ram:['a','Why more desk space helps','If your desk is small, you must keep putting papers back in the cupboard to make room. That takes time. A computer with more memory can keep more things on the desk, so it does not need to swap as often.','paper piles on desk'],
search:['a','Why ads and results differ','Some results at the top are ads that companies paid for. They are marked with a small label. The rest are picked by the ranking. Knowing the difference helps you choose which link to trust and click.','search engine ad label'],
passwords:['a','Guessing by trying everything','A thief can try every possible password, one by one, with a fast computer. Each extra letter makes the list many times longer. That is why a phrase of several words is much harder to guess than one short word.','padlock combination lock'],
encryption:['a','Keys that are made fresh','Good systems make a new secret key for each visit. Even if a thief learns one key, the next chat uses a different one. It is like changing the lock on a door each time you go through it.','door lock key'],
};
let s=fs.readFileSync('a.mjs','utf8');
for(const [k,[f,t,x,q]] of Object.entries(add)){
 const i=s.indexOf('["'+k+'",'); const j=s.indexOf('["Putting it all together"',i);
 s=s.slice(0,j)+JSON.stringify([t,x,q])+',\n'+s.slice(j);
}
fs.writeFileSync('a.mjs',s);
