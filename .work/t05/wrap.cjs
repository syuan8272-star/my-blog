// usage: node wrap.js batch.js ; batch exports [{i, hook, desc, c:[[t,p,e,x],...], k:[...]}]
const fs=require('fs');const W='/Users/syuan8272/Desktop/my-blog/.work/';
const old=fs.readFileSync(W+'bk-old/t-05.jsonl','utf8').trim().split('\n').map(l=>JSON.parse(l));
let b=[];const P={};for(const f of fs.readdirSync(W+'t05'))if(/^b\d+\.cjs$/.test(f))b=b.concat(require(W+'t05/'+f));for(const f of fs.readdirSync(W+'t05'))if(/^patch\d*\.cjs$/.test(f))Object.assign(P,require(W+'t05/'+f));b=b.sort((a,c)=>a.i-c.i);b.forEach(x=>x.c=x.c.map(c=>P[c[0]]||c));
let out='';
for(const x of b){const o=old[x.i];out+=JSON.stringify({slug:o.slug,short:o.short,author:o.author,hook:x.hook,desc:x.desc,concepts:x.c.map(([t,p,e,xx])=>({t,p,e,x:xx})),takeaways:x.k})+'\n';
const bad=x.c.filter(([t,p,e,xx])=>p.length+e.length+xx.length>700||e.length<190||e.length>340||xx.length<150||xx.length>300||p.length<60||p.length>170);
if(bad.length)console.log('LEN',o.slug,bad.map(c=>c[0]+':'+c[1].length+'/'+c[2].length+'/'+c[3].length+'='+(c[1].length+c[2].length+c[3].length)).join(' | '));}
fs.writeFileSync(W+'t-05.new.jsonl',out);console.log('ok',b.length);
