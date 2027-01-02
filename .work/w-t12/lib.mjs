import fs from 'fs';
export const add=B=>fs.appendFileSync('/Users/syuan8272/Desktop/my-blog/.work/t-12.new.jsonl',B.map(b=>JSON.stringify(b)).join('\n')+'\n');
