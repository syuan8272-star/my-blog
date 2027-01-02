const L=require('fs').readFileSync('t-01.new.jsonl','utf8').trim().split('\n').map(JSON.parse);const o=[];
L.forEach((b,i)=>b.concepts.forEach((c,j)=>{const r=[];
 if(c.p.length<60||c.p.length>170)r.push('p'+c.p.length);
 if(c.e.length<190)r.push('e'+c.e.length+' need+'+(190-c.e.length));if(c.e.length>340)r.push('e'+c.e.length);
 if(c.x.length<150)r.push('x'+c.x.length+' need+'+(150-c.x.length));if(c.x.length>300)r.push('x'+c.x.length);
 const t=c.p.length+c.e.length+c.x.length;if(t>700)r.push('T'+t);
 if(r.length)o.push(b.slug.slice(0,12)+' | '+c.t+' | '+r.join(' '));}));
console.log(o.join('\n'));
