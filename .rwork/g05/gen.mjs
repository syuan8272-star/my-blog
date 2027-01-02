import d from "./a.mjs"; import r from "./b.mjs"; import c from "./c.mjs"; import {writeFileSync} from "node:fs";
c["shwedagon-pagoda"][4]="The top of the stupa reportedly carries thousands of diamonds, with a 76 carat diamond crowning the finial.";
c["prambanan-temple"][3]="The temple dates from about 850 CE, and rebuilding the fallen stones is a huge jigsaw puzzle.";
c["kek-lok-si"][1]="Its canopy pavilion shelters the statue from tropical rain and gives it a calm, open setting.";
c["borobudur"][3]="The large central stupa at the very top is closed and reportedly empty.";
c["borobudur"][4]="Guides and cycling tours run through rice fields to smaller sites like Pawon and Mendut temples.";
c["temple-of-heaven"][4]="The trees number about 3,500, and many are said to be several centuries old.";
c["pha-that-luang"][3]="Nearby Wat That Luang Neua is a monastery with a quiet courtyard, and it is a calm place to sit.";
c["ananda-temple-bagan"][1]="The temple was completed around 1105 and is still in active use, with an annual festival in January.";
c["senso-ji-temple"][3]="The smoke is said to cure ailments, so people rub it onto aching knees or heads.";
c["borobudur"][2]="The Lalitavistara scenes show the Buddha's birth, and panels also depict ships and farms.";
c["wat-rong-khun-white-temple"][2]="The sculpted hands number in the hundreds, and the bridge crosses a pool of them.";
c["meenakshi-temple"][0]="The southern gateway is the tallest at about 52 meters.";
c["shaolin-monastery"][4]="The peak is about 1,500 meters high, and is one of China's Five Great Mountains.";
c["pha-that-luang"][2]="The festival is one of the largest in Laos and ends with a candlelit procession.";
c["fushimi-inari-shrine"][0]="Inari's famous gates were first donated in the Edo period, and new ones are still added today.";
c["wat-rong-khun-white-temple"][0]="Its all-white color is meant to show the purity of the Buddha, while the mirrors stand for his wisdom.";
const out=d.map((e)=>{ if(r[e[0]])e=r[e[0]]; let [s,name,country,hook,wiki,sl]=e;
 if(s==="bayon-temple"||s==="shaolin-monastery")hook+=(s==="bayon-temple"?" Walk among them at sunrise.":" Martial arts, Zen and mountain air.");
 return JSON.stringify({slug:'p05-'+s,name,country,hook,wiki,slides:sl.map(([t,x,q],i)=>{
  if(t==='Built by Monks, Rewarded by a King')t='Monks and a King';
  const a=c[s][i]; if(a&&x.split(/\s+/).length<40){let y=x+' '+a;const ok=z=>z.split(/\s+/).length<=55&&z.length<=330;if(!ok(y)){const b=a.split(/, and | and the /)[0].replace(/[.,]$/,'')+'.';y=x+' '+b}if(!ok(y)&&ok(x))y=x;x=y}
  return {t,x,q}})});});
writeFileSync('.rwork/pl/p05.jsonl',out.join('\n')+'\n');
