import fs from 'fs';
for (const f of process.argv.slice(2)) { const a=(await import('./'+f)).default; a.forEach(s=>console.log(f,s[1],s[5].split(/\s+/).length,s[5].split('\n\n').length,s[2].length,s[3].length)); }
