# Task: rewrite the cover TITLE of every story in your chunk in the style of the YouTube channels fern and LEMMiNO, plus your own twist

DoomLearner is a swipe app of short true stories. Every story has a `hook` (teaser, stays as the caption: do NOT change it) and a cover `title`. You write the new title. The owner approved this exact style on a trial round (ten titles, shown below). Do it for every story of your chunk.

## Input
`node .cwork/chunk.mjs N 2000` (N = your chunk number) prints slug, CURRENT TITLE, HOOK, DESC and the first 2000 characters of the BODY for every story. Read more of a body (grep the slug in `src/data/stories/`) whenever a claim or number matters.

## Output (ONLY this)
`{ "<slug>": "<title>", ... }` with EVERY slug of your chunk, saved to `.cwork/titles3/tN.json`. Do NOT edit anything under `src/` and do not touch other agents' files.

## The style (approved examples from the trial round)
- The Spy Who Invented an Entire Network of Spies   (the [role] who [surprising thing])
- The Swindler Who Bought a Bank With Fake Money
- The Postman Who Spent 33 Years Building a Palace
- The Man Who Forgot Everyone Within Minutes
- The Teenage Mother Who Saved the Expedition's Journals
- The Roman Poisoner Who Sold Death as Cosmetics
- How a Corsair Beat a Fleet Twice His Size   (How [unlikely person] [did the near-impossible])
- How a Concubine Seized an Empire for 47 Years
- How Rome Lost Three Legions in a Forest
- The O.K. Corral Gunfight Wasn't at the O.K. Corral   (paradox)
- The Bomb in the Cassette Player Over Lockerbie   (LEMMiNO: [odd object] + [famous place/name])
- The Message That Reportedly Won Salamis   (hedge kept when the source hedges)
- Varosha, the Resort Abandoned With Tables Set   (place + one eerie detail)
- Scott's Team Died 11 Miles From a Depot   (a stake/number)
- The Vanishing of Flight 370 / The Search for D. B. Cooper / The Enduring Mystery of Jack the Ripper   (LEMMiNO frames: ONLY for genuinely unsolved or disappeared subjects)
- fern titles for reference: The Only Nazi Hitler Feared, Why El Mencho Was So Hard to Catch, The FBI's Most Valuable Agent, The Unsolved Murder in Room 1046, The Hunt for America's Smartest Killer.

Recipe: pick the story's most surprising fact (a strange object, a number, a paradox, a price, a reversal) and build a title around it with a subject doing something. Name the person/place/event when it helps recognition, otherwise use a role plus the odd detail. Withhold the payoff/ending. Add your own twist: a vivid concrete noun, a contrast, or a number. Vary the frames: "The X Who Y", "How X Y", "Why X Z", "X, the Y", "The Vanishing/Hunt/Search/Legend of" (only when true), paradoxes, stakes, "[Number] [Units] [Event]", "[Name] and the [Odd Object]".

## Hard rules
1. 3 to 9 words, max 64 characters.
2. No colons, dashes (- – —) except inside hyphenated words and number ranges, no quotation marks, no question marks, no exclamation marks. Commas and one period are fine.
3. Every claim and EVERY number must be supported by the story text (body, or hook/desc when the body agrees). Superlatives (first, only, last, most, worst, never, richest) only if the body says so. Keep hedges ("reportedly", "said to", "legend", "probably") whenever the body hedges. Never add a fact that isn't in the story.
4. Do not give away the ending, and do not reuse the hook's sentence.
5. Each title is unique and specific to its story (a proper noun or odd detail only this story has).
6. Variety in your chunk: at most 45% may start with "The"; at most 25% may match "The X Who Y"; no more than 6 titles may share the same first two words; use at least 10 different structures; no two titles in the chunk with the same ending phrase.
7. Sensitive stories (massacres, child victims, genocide, suicide, terror): factual, respectful, no sensationalism or jokes.
8. Accents and names are spelled as in the body.
9. If the current title is already in this style, keep or polish it.

## Checker (must print ok before you finish)
`node .cwork/check-titles3.mjs N`: coverage, 3-9 words, 64 chars, punctuation, duplicates across the whole app, "The" share, repeated first two words, numbers in the title appear in the story text.

## Final message (max 5 lines)
Count written, plus the 5 titles you are least sure are fully supported by the body (slug + why). Do not paste the titles.
