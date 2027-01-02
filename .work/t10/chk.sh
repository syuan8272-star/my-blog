cd /Users/syuan8272/Desktop/my-blog; node .work/t10/build.js >/dev/null && OLD=.work/bk-old node scripts/check-books.mjs .work/t-10.new.jsonl 2>&1 | grep -v missing | cut -c1-130
