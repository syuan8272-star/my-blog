import fs from "fs";
const t=fs.readFileSync(process.argv[2],"utf8").trim().split("\n");
for(let i=0;i<t.length;i+=20){const s=t.slice(i,i+20);
const r=await(await fetch("https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&titles="+encodeURIComponent(s.join("|")))).json();
const q=r.query;const red={};(q.normalized||[]).forEach(x=>red[x.from]=x.to);(q.redirects||[]).forEach(x=>{for(const k in red)if(red[k]==x.from)red[k]=x.to;if(!red[x.from])red[x.from]=x.to});
for(const x of s){const to=red[x]||x;const p=Object.values(q.pages).find(p=>p.title==to);console.log(x,"=>",to,p&&p.missing===undefined&&p.thumbnail?"IMG":"BAD")}}
