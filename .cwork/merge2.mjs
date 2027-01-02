import fs from 'node:fs';
const fix={
'25-kodak-digital-camera-sasson':'Kodak Executives Shrugged at the First Digital Camera',
'09-ba-5390-windscreen':'A Captain Was Sucked Halfway Out of His Plane',
'42-dred-scott-decision-1857':'Dred Scott Sued for Freedom and Lost',
'42-little-bighorn-custer-last-stand':'A Wounded Horse Named Comanche Reportedly Outlived Custer’s Men',
'21-jal-flight-123-survivors':'JAL 123 Flew 32 Minutes Without Hydraulics',
'27-flor-de-la-mar':'Sultan\u2019s Stolen Treasure Sank With Flor de la Mar',
};
const T={};for(let i=1;i<=19;i++)Object.assign(T,JSON.parse(fs.readFileSync(`.cwork/titles2/t${i}.json`,'utf8')));
Object.assign(T,fix);fs.writeFileSync('.cwork/titles2/final.json',JSON.stringify(T,null,1));
for(const[s,v]of Object.entries(fix)){const n=v.split(/\s+/).length;if(n>9)console.log('LONG',s,n,v)}
const d='src/data/stories/';let n=0;
for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.jsonl'))){
 const out=fs.readFileSync(d+f,'utf8').split('\n').map((l)=>{if(!l.trim())return l;const o=JSON.parse(l);const t=T[o.slug];if(!t)return l;
  const m=/^\{"title": "(?:[^"\\]|\\.)*", /.exec(l);if(!m)throw new Error('no title prefix '+o.slug);n++;return '{"title": '+JSON.stringify(t)+', '+l.slice(m[0].length);});
 fs.writeFileSync(d+f,out.join('\n'));}
console.log('replaced',n);
