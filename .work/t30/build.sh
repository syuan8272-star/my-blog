#!/bin/sh
cd /Users/syuan8272/Desktop/my-blog
rm -f .work/t-30.new.jsonl
for i in 1 2 3 4 5 6 7 8 9 10 11 12 13; do [ -f .work/t30/b$i.cjs ] && .work/t30/run.sh b$i; done
OLD=.work/bk-old node scripts/check-books.mjs .work/t-30.new.jsonl 2>&1 | grep -v "missing original" | head -${1:-40}
