const fs=require("fs");
const old=fs.readFileSync("bk-old/t-17.jsonl","utf8").trim().split("\n").map(JSON.parse);
const data={};
for(const f of fs.readdirSync(__dirname).filter(f=>/^[a-z]\.cjs$/.test(f)))for(const b of require("./"+f))data[b.s]=b;
const out=[],errs=[];
const PF=require("./pfix.cjs");let pfHit=0;
const F={t:"t",p:"p",e:"e",x:"x"};
for(const [sl,i,f,add] of [...require("./p.cjs"),...require("./p2.cjs"),...require("./p3.cjs"),...require("./p4.cjs"),...require("./p5.cjs")]){const b=data[sl];if(!b){errs.push("patch?"+sl);continue}const k=["t","p","e","x"].indexOf(f);if(f==="p")b.c[i][k]=b.c[i][k].replace(/\.$/,"")+add+".";else b.c[i][k]+=add}
for(const o of old){const b=data[o.slug];if(!b){errs.push("missing "+o.slug);continue}
 for(const [sl,st,np] of PF)if(sl===o.slug)for(const c of b.c)if(c[1].startsWith(st)){c[1]=np;pfHit++}
 const n={slug:o.slug,short:o.short,author:o.author,hook:b.hook||o.hook,desc:b.desc||o.desc,
  concepts:b.c.map(([t,p,e,x])=>({t,p,e,x})),takeaways:b.tk};
 const R=(k,v,a,z)=>{if(v.length<a||v.length>z)errs.push(`${o.slug} ${k} ${v.length} [${a},${z}] ${v.slice(0,30)}`)};
 R("hook",n.hook,40,170);R("desc",n.desc,150,430);
 if(n.concepts.length<5||n.concepts.length>10)errs.push(o.slug+" nconc");
 n.concepts.forEach((c,i)=>{R(i+"t",c.t,5,60);R(i+"p",c.p,60,170);R(i+"e",c.e,190,340);R(i+"x",c.x,150,300);
  const tot=c.p.length+c.e.length+c.x.length;if(tot>700)errs.push(`${o.slug} ${i} total ${tot}`)});
 if(n.takeaways.length<3||n.takeaways.length>6)errs.push(o.slug+" ntk");
 n.takeaways.forEach((t,i)=>R("tk"+i,t,30,140));
 out.push(JSON.stringify(n));}
console.log(errs.join("\n"));console.log(out.length,"built, pfix",pfHit);
if(process.argv[2]==="final"&&!errs.length&&out.length==50)fs.writeFileSync("t-17.new.jsonl",out.join("\n")+"\n");
