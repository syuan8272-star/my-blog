# Book "about" lines: spec

Input: `.rwork/bs/inNN.txt`, 150 lines, each `slug | title | author | hook and description (cut)`.
Output: `.rwork/bs/outNN.tsv`, one line per input book, exactly `slug | line`, in the same order, nothing else (no header, no comments). Write it with a small node or python script or heredoc in your own folder `.rwork/bs/workNN/`; never use /tmp or shared folders (other agents run at the same time).

`line` = a small gray caption shown under the book title on its cover: a quick label for what the book is about, like a subtitle.
- 3 to 9 words, at most 58 characters, sentence case (capital first letter, proper nouns capitalised), no final period.
- No dash characters (– —), no colons, semicolons, quotes, question marks or exclamation marks.
- Say the subject or the promise in plain words: "How public opinion is quietly shaped", "Why some industries make money and others don't", "Modern grammar and style rules, simply put", "What makes software teams fast and stable". For stories/biography/memoir say who or what: "A surgeon's life in the operating room".
- Do NOT repeat the title's own words as a subtitle, do not start with "A book about", do not use the author's name.
- Every line in your file must be different from the others.
- Base it on the hook/description given; if you know the book well, you may sharpen it, but never invent content.
Run `node .rwork/check-bs.mjs NN` until it prints `ok (150)` (or your count). Final reply: one line only, saying done.
