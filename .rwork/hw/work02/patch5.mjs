import fs from 'fs';
const R=[
['How does a spinning disk store a whole movie?','What lets a spinning disk hold a whole movie?'],
['How does a website know your password without storing it?','How can a website check your password without keeping it?'],
['How does a letter travel across the world in seconds?','What happens when an email crosses the world in seconds?'],
['How does a computer tell that you are not a robot?','How can a computer tell that you are not a robot?'],
['How does your phone fix a typo before you notice it?','Why does your phone fix a typo before you notice it?'],
['How does a screen know exactly where your finger is?','How can a screen tell exactly where your finger is?'],
['How does a phone unlock just by looking at your face?','What makes a phone unlock just by looking at your face?'],
['How does typing a name take you to the right computer?','How does typing a name reach the right computer?'],
['How does a mouse know which way you are moving it?','How can a mouse tell which way you are moving it?'],
['How does a speaker understand what you just said?','How can a speaker understand what you just said?'],
['How does your email tell junk apart from real mail?','How can your email tell junk apart from real mail?'],
['How does your email tell junk apart from real mail?','x'],
];
const add={
cpu:['Fast but not magic','Speed comes from doing steps very quickly, not from being clever. A processor cannot guess what you want. It follows the steps it is given, and it follows them exactly. If the steps are wrong, the answer is wrong, just very fast.','computer chip wafer'],
ram:['Things wait in line','When you open a program, the computer copies it from storage into memory. That copy takes a moment, which is why a big game takes time to start. After that, everything it needs is on the desk and works quickly.','loading bar screen'],
search:['Keeping the index fresh','The web changes all the time, with new pages and gone pages. So the crawlers keep going back to visit. Popular pages that change often are visited more. A small page that rarely changes may be checked once in a while.',''],
passwords:['Using a key that is not a word','Some sites let you log in with a passkey instead. Your device makes a secret key and a matching public key. The site keeps only the public one, so there is no password to steal from the site.',''],
encryption:['Why the lock can be public','With two keys, a site can show its public key to everyone. People lock messages with it, but only the site has the private key that opens them. So strangers can talk in secret without ever meeting first.',''],
};
for(const f of ['a','b','c','d','e']){let s=fs.readFileSync(f+'.mjs','utf8');for(const [a,b] of R)if(b!=='x')s=s.split(a).join(b);
 if(f==='a') for(const [k,[t,x,q]] of Object.entries(add)){const i=s.indexOf('["'+k+'",'); const j=s.indexOf('["Putting it all together"',i); s=s.slice(0,j)+JSON.stringify([t,x,q])+',\n'+s.slice(j);}
 fs.writeFileSync(f+'.mjs',s);}
