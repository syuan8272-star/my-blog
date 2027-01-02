cd /Users/syuan8272/Desktop/my-blog; OLD=.work/bk-old node scripts/check-books.mjs .work/t-03.new.jsonl | cut -c1-105 | grep -v "missing original" | head -${1:-30}
