import fs from 'fs';
const d=new Set(fs.readFileSync('dups.txt','utf8').trim().split('\n'));
const mc=fs.readFileSync('mc.txt','utf8').trim().split('\n').map(l=>{const[q,a]=l.split(' ## ');return{q,a:a.split('|')}}).filter(x=>!d.has(x.q));
const tf=fs.readFileSync('tf.txt','utf8').trim().split('\n').map(l=>{const[q,t]=l.split(' ## ');return{q,tf:t==='T'}}).filter(x=>!d.has(x.q));
console.log(mc.length,tf.length,tf.filter(x=>!x.tf).length);
const out=[...mc.slice(0,140),...tf.slice(0,60)];
fs.writeFileSync('../u09.jsonl',out.map(o=>JSON.stringify(o)).join('\n')+'\n');
