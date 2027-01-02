# Task: rewrite the cover TITLE of every story in your chunk, so a reader CLICKS it

DoomLearner is a swipe app of short true stories. Every story has a `hook` (one-sentence teaser, stays as the caption, do NOT change it) and a cover `title`. The current titles (round 1) are accurate but often read like museum labels ("Odoacer and the Boy Emperor", "The Stone Money of Yap"). The owner wants titles they would actually CLICK, like a great fern / LEMMiNO YouTube title. You rewrite each one.

## Your input
`node .cwork/chunk.mjs N 1600` (N = your chunk number) prints each story: slug, CURRENT TITLE, HOOK, DESC and the first 1600 characters of the BODY. For any story where a number/claim matters, read the full body: grep the slug in `src/data/stories/`.

## Your output (ONLY this)
A JSON object `{ "<slug>": "<new title>", ... }` with EVERY slug of your chunk, saved to `.cwork/titles2/tN.json`. Do NOT edit anything under `src/`. Do not touch other agents' files.

## What makes a title clickable (the owner approved these 20 examples)
- 1,900 Miles in 10 Days, Dead in 18 Months   (Pony Express: a number with a twist)
- Aqaba's Guns All Pointed the Wrong Way   (a strange, concrete detail)
- A Toy Train Ended Japan's 200 Years of Isolation   (absurd cause, huge effect)
- Betamax Had the Better Picture. It Still Lost.   (contradiction; a short second sentence is fine)
- One Tiny Error Blew Up NASA's First Venus Probe   (small cause, huge consequence)
- The First 8,000-Metre Summit Cost Him His Fingers   (achievement + price)
- Nobody in the West Knew the Spymaster's Face   (a gap the reader wants filled)
- Sixty Years Claiming to Be the Tsar's Daughter   (withhold the verdict)
- He Spared the Boy Emperor and Ended Rome   (a choice with a consequence)
- 14 Pianos Inside One Harlem Mansion   (one vivid, specific object)
- A Dish Left on a Bench Saved Millions of Lives   (mundane cause, big effect)
- The Horse That Fooled Berlin's Experts at Math
- Prisoners Killed Their Guards and Led 300 Out
- 56 Years Later, Malcolm X Convictions Thrown Out

Levers (use ONE strong one per title): (1) contradiction ("X had everything, still lost"); (2) number with a twist; (3) a strange concrete detail/object; (4) small cause, huge effect; (5) a gap or secret ("Nobody knew...", "Why ... Was So Hard to Catch"); (6) stakes or price ("cost him", "at the price of"); (7) fern/LEMMiNO frames where the story IS a mystery ("The Vanishing of X", "The Hunt for X", "The Unsolved X"). Mystery frames only for genuinely unsolved or hunted stories.
Write a sentence with a subject doing something (verbs!), not a noun-label. Prefer "He/She/They" or a concrete noun as subject. Avoid "X and the Y" and "The X of Y" label patterns (allowed for at most ~10% of your chunk, only for true mysteries). Never put the outcome/answer the reader is meant to discover in the title, but DO keep the tension.

## Hard rules
1. 3 to 9 words, max 64 characters.
2. No colons, dashes (- – —) except in hyphenated words/number ranges, no quotation marks, no question marks, no exclamation marks. Commas and one period (two short sentences) are fine.
3. Every factual claim and EVERY number must be supported by the story BODY (not only the hook). Superlatives (first, only, last, most, worst, never) only if the body says so. Keep hedges ("reportedly", "legend", "may have") when the body hedges: e.g. "Forgotten Wallet" claims for Diners Club must say "Legend". Do not use numbers that you computed yourself unless the body gives the dates (write the number only if the body states it).
4. Do not name the twist/ending. Do not reuse the hook's sentence.
5. Each title must be unique in the app and specific to this story: include the proper noun or the detail only this story has. A title must not fit two stories.
6. Variety in your chunk: at most 20% start with "The"; at most 10% use the "X and the Y" / "The X of Y" label frames; use at least 8 different structures; no more than 3 titles in your chunk may share the same first two words.
7. Sensitive stories (massacres, child victims, genocide, suicides): stay factual and respectful; no sensationalism, no jokes, no "shocking".
8. Accents are fine (Ogooué, Çelebi). Keep names spelled as in the body.
9. Do not make a title worse than the current one: if the current title is already clickable and accurate, you may keep it or polish it.

## Checker (run before you finish, fix everything it reports)
`node .cwork/check-titles2.mjs N` must print `ok`. It checks slug coverage, word count/length, punctuation, duplicates inside the app, the "The" share, repeated first-two-words, and that numbers in the title appear in the story text.

## Final message (5 lines max)
Count written, and the 5 titles you are least sure are fully supported by the body (slug + why). Do not paste titles.
