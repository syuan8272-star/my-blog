import d from "./a.mjs"; import r from "./b.mjs";
d.forEach(e=>{if(r[e[0]])e=r[e[0]];console.log(e[0]+' '+e[5].map(([t,x])=>x.split(/\s+/).length+'/'+x.length).join(' '))});
