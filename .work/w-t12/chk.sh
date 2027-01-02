cd /Users/syuan8272/Desktop/my-blog
OLD=.work/bk-old node scripts/check-books.mjs .work/t-12.new.jsonl 2>&1 | grep -vi "missing original" | cut -c1-130 | head -${1:-30}
