import fs from 'fs';
const F='/Users/syuan8272/Desktop/my-blog/.work/t-12.new.jsonl';
export function patch(list){
 const L=fs.readFileSync(F,'utf8').trim().split('\n').map(JSON.parse);
 for(const [slug,t,u] of list){
  const b=L.find(b=>b.slug===slug); if(!b) throw slug;
  if(t==='*'){Object.assign(b,u);continue}
  const c=b.concepts.find(c=>c.t===t); if(!c) throw slug+t;
  Object.assign(c,u);
 }
 fs.writeFileSync(F,L.map(b=>JSON.stringify(b)).join('\n')+'\n');
}
