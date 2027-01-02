#!/bin/sh
# usage: go.sh bN.mjs N  (truncate to N lines, append batch, check)
cd /Users/syuan8272/Desktop/my-blog
head -$2 .work/t-25.new.jsonl > .work/t25/h && mv .work/t25/h .work/t-25.new.jsonl
node .work/t25/add.mjs $1 && OLD=.work/bk-old node scripts/check-books.mjs .work/t-25.new.jsonl 2>&1 | head -20
