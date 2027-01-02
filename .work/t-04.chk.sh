cd /Users/syuan8272/Desktop/my-blog
node .work/t-04.build.cjs >/dev/null
OLD=.work/bk-old node scripts/check-books.mjs .work/t-04.new.jsonl | grep -v "missing original" | sed -E 's/t-04.new.jsonl:[0-9]+ //; s/\(want[^)]*\): .{0,0}.*//' | cut -c1-90
