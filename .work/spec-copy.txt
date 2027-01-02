# Task: REWRITE book-summary slideshows with richer, more comprehensive concept slides (JSONL)

Project: /Users/syuan8272/Desktop/my-blog (run commands from there). WORK = /Users/syuan8272/Desktop/my-blog/.work. You OWN exactly one new file: WORK/<FILE>.new.jsonl while working, then src/data/books/<FILE>.jsonl at the end (<FILE> like t-07 is in your prompt). The ORIGINAL batch (~50 books, old format) is at WORK/bk-old/<FILE>.jsonl. Read it, then write the new version with the SAME books (same slug, short, author) in the same order. Touch nothing else, run no git commands. Keep ALL your work files inside WORK (not /tmp).

## New entry format: one JSON object per line, fields exactly
{"slug","short","author","hook","desc","concepts","takeaways"}   (NO "action" field, NO "l" field)
- slug, short, author: copy EXACTLY from the original.
- hook: 40-170 chars. Teaser: curiosity, a surprising claim from the book. Keep the original if good; improve if weak.
- desc: 150-430 chars. What the book argues and what the reader will learn. Keep the original if good.
- concepts: 5 to 10 objects {"t","p","e","x"} (ONLY these 4 keys). One concept = one slide. Use the original concepts as a base but make each one deeper, and ADD concepts (up to 10) when the book has further valuable ideas. Drop weak or duplicate ones. Order as the book builds its argument.
  - t: 5-60 chars. Concept title.
  - p (POINT): 60-170 chars. The idea stated clearly in one or two sentences.
  - e (EVIDENCE/EXAMPLE): 190-340 chars. A REAL example, study, story, case or experiment that THE AUTHOR actually uses in this book (name the people, place, company, numbers). Not generic everyday illustrations or "most teams do X". If you cannot recall what the book itself uses, use the author's best-documented concrete case for that idea and flag the book as unsure in your final reply. Never invent a study, quote or number. Do not attribute a case to the author if you are not sure they cite it.
  - x (EXPLANATION): 150-300 chars. Why the example proves the point and how the mechanism works. Fuller reasoning, not a restatement. Plain words.
  - HARD LIMIT: p+e+x together <= 700 characters (must fit one phone slide, no scrolling).
  - NO "link"/"so what do you do" sentence at the end of a concept. Concepts only teach.
- takeaways: 3-6 strings, each 30-140 chars. The book's key ideas to remember (statements, not tasks). Include a "what you can do" item ONLY if genuinely, directly applicable to improving the reader's life; most takeaways should be insights. No action plan anywhere.

## Quality bar
- Attractive, clear, vivid, easy to read; every sentence carries information; no filler, no repeating the concept title in the point.
- ACCURACY first: everything from memory. Only state facts/studies/names/numbers you are confident in and that belong to this book. If unsure, soften ("about", "reportedly") or choose another example.
- Each book/concept different: vary sentence openings and rhythm; no template skeleton.
- Write EVERY entry by hand yourself. No generators that assemble text. (A tiny script to wrap hand-written text into JSON lines is fine.)
- Before finishing, scan your own "e" fields once: any that merely says "he suggests/argues/recommends..." without a named person, company, study, place or event must be rewritten with a concrete case or the concept dropped.

## Workflow
1. Read your original file in small parts (use a small node script printing a few books at a time, or Read with offset/limit). Never print huge outputs.
2. Write new entries in batches of ~4 books appended to WORK/<FILE>.new.jsonl (valid JSON per line; escape quotes; no raw newlines inside strings).
3. Every few batches: OLD=WORK/bk-old node scripts/check-books.mjs WORK/<FILE>.new.jsonl (while incomplete it reports "missing original": expected; fix everything else).
4. When all books are written and the checker prints ALL OK: cp WORK/<FILE>.new.jsonl src/data/books/<FILE>.jsonl and run: OLD=WORK/bk-old node scripts/check-books.mjs src/data/books/<FILE>.jsonl
5. Final reply: ONE short paragraph: file, count, and the books/facts you were unsure about.
