cd /Users/syuan8272/Desktop/my-blog; OLD=.work/bk-old node scripts/check-books.mjs .work/t-13.new.jsonl 2>&1 | grep -v "missing original" | head -${1:-30}
