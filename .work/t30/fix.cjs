// usage: node fix.cjs file "old" "new"
const fs=require("fs");const [f,a,b]=process.argv.slice(2);let s=fs.readFileSync(f,"utf8");if(!s.includes(a)){console.log("NOT FOUND",a);process.exit(1)}fs.writeFileSync(f,s.replace(a,b));
