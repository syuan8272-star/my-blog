# Task: write a cover TITLE for every story in your chunk (fern + LEMMiNO style)

DoomLearner is a swipe app of short true stories. Each story currently has a `hook` (a long one-sentence teaser; it stays as the caption, do NOT change it). You write a NEW short cover `title` for each story, in the style of the YouTube channels fern and LEMMiNO.

## Your input
`node .cwork/chunk.mjs N` (N = your chunk number) prints, for each story: slug, HOOK, DESC, and the first 700 characters of the BODY. For any story where the twist/claim matters, read more of the body: `node .cwork/chunk.mjs N 2500`, or grep the story in `src/data/stories/`.

## Your output (ONLY this)
Write one JSON object `{ "<slug>": "<title>", ... }` with EVERY slug in your chunk, to `.cwork/titles/tN.json`. Do NOT edit any file in `src/`. Do not touch other agents' files.

## What the titles do (learned from 48 fern and 50 LEMMiNO titles)
- fern sells a VERDICT or a hard number: "The Only Nazi Hitler Feared", "Why El Mencho Was So Hard to Catch", "How Iran's Leader Was Killed", "The FBI's Most Valuable Agent", "The Unsolved Murder in Room 1046", "Exposing a $1,900,000,000 Pharma Company", "The Hunt for America's Smartest Killer".
- LEMMiNO sells a PUZZLE: [mystery word] + [proper noun]: "The Vanishing of Flight 370", "The Search For D. B. Cooper", "The Enduring Mystery of Jack the Ripper", "The Legend of the Bermuda Triangle", "The Lost Colony of Roanoke", "The Dyatlov Pass Case", "The Great Silence".
- Both name the question and WITHHOLD the answer. Never state the outcome/twist in the title.

## Frames by story type (pick what the story supports; vary them)
- manhunt / crime: "The Hunt for ...", "Why [X] Was So Hard to Catch", "The Unsolved ..."
- unsolved / strange / disappeared: "The Vanishing of ...", "The Search for ...", "The Mystery of ...", "The Legend of ...", "The Lost ...", "The ... Case"
- clever plan / heist / escape / rescue: "How [unlikely people] [did the near-impossible]", "The [Adjective] Heist/Escape of ..."
- person with a twist: "The Only / Most / First / Last [role] Who ...", "The [Role] Who [Does Something Surprising]"
- disaster / battle / turning point: "The Night ...", "How [N] Men ...", "The Day ...", name + event
- science / invention / discovery: "The Accident That ...", "How [X] Became ...", "The [Noun] That [Did Something Odd]"
- numbers help (fern): "28 Years on Death Row", "The $10,000,000 Scam", "Room 1046": use ONE number or ONE proper noun if the story gives a striking one.

## Hard rules
1. 3 to 9 words. No more than 60 characters.
2. No dashes (no - – —) except inside a hyphenated word or number range; no colons; no question marks except rarely; no quotation marks; no "you won't believe".
3. Every factual claim in the title must be supported by the story's BODY (not just the hook). Superlatives (only / first / last / most / worst) only if the body proves it. If the story says "reportedly/may have", hedge or avoid the claim. Do not use a number unless the body gives it.
4. Do not give away the answer/twist. Do not repeat the hook's wording; this is a different angle.
5. Variety inside your chunk: at most about one third may start with "The". Use at least 8 different frames across your chunk. Do not give two stories the same title, and avoid reusing generic titles like "The Vanishing of X" more than ~6 times.
6. Do not use the LEMMiNO "Mystery/Vanishing/Search" frames on solved, successful or cheerful stories (a rescue, a successful raid, an invention).
7. Every title is unique across the whole app: include the proper noun/detail that only this story has. Never write a title that could fit two stories.

## Checker (run before you finish, fix everything it reports)
`node .cwork/check-titles.mjs N` must print `ok`. It checks: every slug present and no extras, word count, length, forbidden punctuation, duplicates inside your file and vs. all other agents' files.

## Final message
Report in 5 lines or fewer: count written, the 5 titles you are least sure are supported by the body (slug + why). Do not paste the titles.
