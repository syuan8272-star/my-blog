// usage: node t16patch.cjs patchfile ; patch lines: file|title|field|newtext  (field e or x or p)
const fs=require("fs");
for(const ln of fs.readFileSync(process.argv[2],"utf8").split("\n")){
 if(!ln.trim())continue; const [f,t,fld,...r]=ln.split("|"); const txt=r.join("|").trim();
 const path="t16/"+f; const L=fs.readFileSync(path,"utf8").split("\n"); let hit=-1;
 for(let i=0;i<L.length;i++){ if(L[i].startsWith("C|"+t+"|")){hit=i;break;} }
 if(hit<0){console.log("NOT FOUND",t);continue;}
 const p=L[hit].split("|"); const k={p:2,e:3,x:4}[fld[0]]; p[k]=fld.endsWith("+")?p[k].replace(/ +$/,"")+" "+txt:txt; L[hit]=p.join("|"); fs.writeFileSync(path,L.join("\n"));
}
