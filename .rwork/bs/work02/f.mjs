import fs from 'fs';
const m={
'managing-the-unexpected':'How risky teams stay reliable by heeding small failures',
'the-leadership-challenge':'What people want from leaders and how to deliver',
'the-progress-principle':'Why small daily wins drive motivation at work',
'the-truth-about-burnout':'Why a job and person mismatch wears us out',
'through-the-labyrinth':'The winding path women face toward leadership',
'the-logic-of-scientific-discovery':'Science as bold guesses tested by disproof',
'what-is-this-thing-called-science':'Philosophers answer what makes science special',
'an-enquiry-concerning-human-understanding':'What we can know and why habit beats reason',
'the-enigma-of-reason':'Why we evolved to argue and persuade',
'on-friendship':'Why true friendship needs virtue',
'thirty-six-stratagems':'Chinese proverbs on deception and surprise in conflict',
'the-machine-that-changed-the-world':'The MIT study that named lean car production',
'get-out-of-your-mind-and-into-your-life':'Acceptance therapy for freeing yourself from painful thoughts'.split(' ').slice(0,7).join(' '),
'emotional-blackmail':'How fear, obligation and guilt control you',
'what-happened-to-you':'How early experience shapes the stressed brain',
'the-autistic-brain':'Three ways of thinking in autistic minds',
'the-circadian-code':'Timing light, meals and sleep to your body clocks',
'beyond-addiction':'A kinder science based way to help loved ones',
'waking-the-tiger':'Releasing trauma stored as survival energy in the body',
'always-hungry':'Why fat cells drive hunger and how to calm it',
'the-harvard-medical-school-guide-to-tai-chi':'The evidence for slow movement to ease pain',
};
const p='.rwork/bs/out02.tsv';
fs.writeFileSync(p,fs.readFileSync(p,'utf8').split('\n').map(l=>{const s=l.split(' | ')[0];return m[s]?s+' | '+m[s]:l}).join('\n'));
