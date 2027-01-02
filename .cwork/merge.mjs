import fs from 'node:fs';
const fix={
'60-mary-kingsley-west-africa':'The Victorian Woman on the Ogooué River',
'22-ben-saunders-scott-expedition':'Two Explorers and Scott’s Unfinished Journey',
'30-mclibel-case':'The McLibel Trial of 313 Court Days',
'28-winchester-mystery-house':'Sarah Winchester’s House of About 160 Rooms',
'29-pancho-villa-movie-star-general':'Pershing’s Eleven-Month Hunt for Pancho Villa',
'50-hiei-marathon-monks':'1,000 Days on Mount Hiei',
'50-tristan-da-cunha-volcano-exile':'Tristan da Cunha’s 264 Islanders',
'33-francis-johnson-ball-of-twine':'A Minnesota Farmer and His Giant Ball of Twine',
'45-mullis-pcr-highway-128':'Kary Mullis and the Idea on the Winding Road',
};
const T={};for(let i=1;i<=19;i++)Object.assign(T,JSON.parse(fs.readFileSync(`.cwork/titles/t${i}.json`,'utf8')));
Object.assign(T,fix);fs.writeFileSync('.cwork/titles/final.json',JSON.stringify(T,null,1));
const d='src/data/stories/';let n=0,miss=0;
for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.jsonl'))){
  const out=fs.readFileSync(d+f,'utf8').split('\n').map((l)=>{if(!l.trim())return l;const o=JSON.parse(l);const t=T[o.slug];if(!t){miss++;return l;}
    if(o.title)return l; n++;return '{"title": '+JSON.stringify(t)+', '+l.trimStart().slice(1);});
  fs.writeFileSync(d+f,out.join('\n'));}
console.log('added',n,'missing',miss);
