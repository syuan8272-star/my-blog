cd /Users/syuan8272/Desktop/my-blog/.work; rm -f t-15.new.jsonl; for f in $(ls c*.mjs | LC_ALL=C sort -V); do node $f || echo FAIL $f; done
cd ..; OLD=.work/bk-old node scripts/check-books.mjs .work/t-15.new.jsonl 2>&1 | grep -v "missing original"
