#!/bin/sh
# usage: run.sh bN  -> append batch to new.jsonl
cd /Users/syuan8272/Desktop/my-blog
node -e 'const a=require("./.work/t30/"+process.argv[1]+".cjs");require("fs").appendFileSync(".work/t-30.new.jsonl",a.map(o=>JSON.stringify(o)).join("\n")+"\n")' $1
