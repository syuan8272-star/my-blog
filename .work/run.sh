cd /Users/syuan8272/Desktop/my-blog/.work; rm -f t-03.new.jsonl; for i in $(ls b*.mjs | sed 's/b//;s/.mjs//' | sort -n); do node b$i.mjs || echo FAIL b$i; done
cd ..; OLD=.work/bk-old node scripts/check-books.mjs .work/t-03.new.jsonl 2>&1 | grep -v "missing original"
