const fs=require('fs');
const old=fs.readFileSync(__dirname+'/bk-old/t-19.jsonl','utf8').trim().split('\n').map(l=>JSON.parse(l));
const all=[];
for(const f of fs.readdirSync(__dirname).filter(f=>/^t19-b\d+\.cjs$/.test(f)))all.push(...require('./'+f));
const ov=fs.existsSync(__dirname+"/t19-ov.txt")?fs.readFileSync(__dirname+"/t19-ov.txt","utf8").split("\n").filter(Boolean):[];
for(const l of ov){const [i0,t,f,...r]=l.split("|");const i=+i0-1;const rr=r.join("|");const m=rr[0];const txt=rr.slice(1);const b=all.find(a=>a[0]==i);if(!b){continue}const c=b[3].find(c=>c[0]==t);if(!c){console.log("NOCONCEPT",l.slice(0,40));continue}const k={p:1,e:2,x:3}[f];c[k]=m=="+"?c[k]+" "+txt:txt}
all.sort((a,b)=>a[0]-b[0]);
const out=all.map(([i,hook,desc,cs,tk])=>JSON.stringify({slug:old[i].slug,short:old[i].short,author:old[i].author,hook,desc,concepts:cs.map(([t,p,e,x])=>({t,p,e,x})),takeaways:tk}));
fs.writeFileSync(__dirname+'/t-19.new.jsonl',out.join('\n')+'\n');
console.log(out.length);
