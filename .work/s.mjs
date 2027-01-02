import fs from 'fs';
const l=fs.readFileSync('/Users/syuan8272/Desktop/my-blog/.work/bk-old/t-15.jsonl','utf8').trim().split('\n').map(JSON.parse);
for(let i=+process.argv[2];i<+process.argv[3];i++){const o=l[i];console.log(i,o.slug,'\nH:',o.hook,'\nD:',o.desc)}
