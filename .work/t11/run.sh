cd /Users/syuan8272/Desktop/my-blog
rm -f .work/t-11.new.jsonl
for f in .work/t11/b*.mjs; do node $f || exit 1; done
OLD=.work/bk-old node scripts/check-books.mjs .work/t-11.new.jsonl 2>&1 | grep -v "missing original" | head -40
wc -l .work/t-11.new.jsonl
