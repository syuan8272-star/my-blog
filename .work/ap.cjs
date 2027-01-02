// append hand-written text: [slug,title,field,text] ; or ["slug","+",[t,p,e,x]] adds concept
const fs=require('fs');const f='t-01.new.jsonl';const A=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const L=fs.readFileSync(f,'utf8').trim().split('\n').map(l=>JSON.parse(l));
for(const [s,t,k,v] of A){const b=L.find(x=>x.slug===s);if(!b){console.log('NOBOOK',s);continue;}
 if(t==='+'){const [a,p,e,x]=k;b.concepts.push({t:a,p,e,x});continue;}
 const c=b.concepts.find(c=>c.t===t);if(!c){console.log('NOC',t);continue;} c[k]=c[k]+' '+v;}
fs.writeFileSync(f,L.map(x=>JSON.stringify(x)).join('\n')+'\n');
