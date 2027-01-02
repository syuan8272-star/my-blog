# Task: rewrite the slides of 50 "How it works" cards so words alone make the reader see it

Input: `src/data/how/hNN.jsonl` (NN = your number): 50 cards, one JSON per line: `{slug,name,thing,wiki,slides:[{t,x,q}]}`.
Output: `.rwork/hr/rNN.jsonl`: the SAME 50 cards, in the same order, with `slug`, `name`, `thing`, `wiki` copied EXACTLY, and `slides` rewritten as `[{"t":...,"x":...}]` (no `q` field at all: slides no longer have pictures, only the cover does).
Use only your own scratch folder `.rwork/hr/workNN/` for drafts. Check with `node .rwork/check-hr.mjs NN` until it prints ok.

## What the new slides must do
The reader is a curious 5 year old (or an adult who wants it plain). There is NO picture on any slide, so the words must build the picture in the reader's head.
- Keep the same order of ideas as the current card (intro slide, one slide per part, a final slide that puts it all together), 5 to 10 slides. You may split or merge a slide when that explains better, and you may add a slide when a step is missing.
- Each slide explains ONE idea so simply and so completely that the reader could draw it: say what the part is, what it looks like or feels like, exactly what it does, and WHY that makes the next thing happen. Use one everyday comparison (a garden hose, a seesaw, a crowd in a hallway, a sponge, a drawbridge, a playground slide) and stay with it for the slide.
- Describe motion and cause in order: "first ... then ... so ...". Show size and feel with things a child knows ("as big as a grape", "the weight of a bag of sugar").
- No jargon. If a real word is needed, name it and explain it in the same sentence.
- Slide 1 introduces the thing and what it is for, and ends with a question that leads to the next slide.
- The final slide combines the parts into the whole thing working in real life, with a concrete everyday example the reader has seen.
- Facts must be right. Keep every fact from the current card that is right, fix anything wrong, use "about" for numbers, and never invent exact figures.

## Rules the checker enforces
- Each slide: title `t` 2 to 6 words (new or kept); text `x` 45 to 95 words and at most 620 characters. The final slide at least 60 words. Slide 1 ends with `?`.
- No dash characters (– —). No two slides with the same title. No sentence over 24 words; at most 15% of sentences over 18 words.
- Fields exactly: slug, name, thing, wiki, slides. Slide fields exactly t, x.
Final reply: one line, the checker result.
