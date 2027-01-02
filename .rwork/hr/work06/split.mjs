import {readFileSync,writeFileSync} from 'node:fs';
const wc=s=>s.trim().split(/\s+/).length;
const cap=s=>s[0].toUpperCase()+s.slice(1);
function fix(se){ // se has trailing punctuation
  if(wc(se)<=18) return se;
  const end=se.slice(-1); if(end==='?') return se;
  const body=se.slice(0,-1);
  const tries=[[', like ','Think of '],[', so ','So '],[', but ','But '],[', yet ','Yet '],[', and ','And '],[', then ','Then ']];
  for(const [sep,lead] of tries){
    const i=body.lastIndexOf(sep); if(i<0) continue;
    const a=body.slice(0,i), b=body.slice(i+sep.length);
    if(wc(a)<5||wc(b)<4) continue;
    if(sep===', and '&&/^(why|it|that)\b/i.test(b)&&false) continue;
    // skip list commas: a ends inside a list (a contains ', ' and b is short noun) — allow anyway
    return a+'. '+(sep===', like '?lead+b:lead+b)+end;
  }
  return se;
}
for(const f of ['p1','p2']){
  const L=readFileSync(f+'.txt','utf8').split('\n').map(l=>{
    const i=l.indexOf(' | '); if(l[0]==='@'||i<0) return l;
    const x=l.slice(i+3);
    const out=x.split(/(?<=[.!?])\s+/).map(fix).join(' ');
    return l.slice(0,i+3)+out;});
  writeFileSync(f+'.txt',L.join('\n'));
}
