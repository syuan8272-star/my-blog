import fs from "fs";
const X={};for(const f of ["x1","x2"])for(const l of fs.readFileSync(`.rwork/p08src/${f}.txt`,"utf8").trim().split("\n")){const [s,...r]=l.split("|");X[s]=r}
let out=[];
for(let n=1;n<=6;n++){const b=fs.readFileSync(`.rwork/p08src/${n}.txt`,"utf8").trim().split(/\n\s*\n/);
for(const blk of b){const L=blk.trim().split("\n");const [slug,name,country,hook,wiki]=L[0].split("|");
const xs=n<6?X[slug]:null;if(n<6&&(!xs||xs.length!==5))console.log("MISSING",slug);
const slides=L.slice(1,6).map((l,i)=>{const [t,x,q]=l.split("|");return {t,x:xs?xs[i]:x,q}});
out.push(JSON.stringify({slug:"p08-"+slug,name,country,hook,wiki,slides}))}}
fs.writeFileSync(".rwork/pl/p08.jsonl",out.join("\n")+"\n");console.log(out.length)
