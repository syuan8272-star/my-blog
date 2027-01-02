cd /Users/syuan8272/Desktop/my-blog/.work
: > t-31.new.jsonl
for f in b?.mjs b??.mjs; do [ -f $f ] && node w31.mjs $f; done
cd ..; OLD=.work/bk-old node scripts/check-books.mjs .work/t-31.new.jsonl 2>&1 | head -${1:-30}
