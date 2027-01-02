cd /Users/syuan8272/Desktop/my-blog/.work && node t16build.cjs && cd .. && OLD=.work/bk-old node scripts/check-books.mjs .work/t-16.new.jsonl | grep -v "missing original" | cut -c1-160
