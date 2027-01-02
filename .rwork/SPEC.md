# Task: write 50 NEW real stories (events from 2000 to today) for the DoomLearner app

You write one JSONL file `.rwork/rNN.jsonl` (NN = your number, 01-20): exactly 50 lines, one JSON object per line, in the EXACT format of the existing stories in `src/data/stories/` (read 2 lines of e.g. `src/data/stories/n7-10.jsonl` first). Do NOT edit anything under `src/`.

## Fields (same order)
`{"title","slug","hook","desc","wiki","body"}`
- **title**: cover title, 3-9 words, max 64 chars, NO dashes, colons, quotes or question marks. Style = fern/LEMMiNO: a verdict, number, or superlative ("The Only Nazi Hitler Feared"), or a mystery frame ("The Vanishing of Flight 370") only for true mysteries; "How/Why ..." and "The X Who Y" allowed; click-worthy but every claim true in your body. At most 40% of your titles may start with "The". No two titles with the same first two words more than 4 times.
- **slug**: `rNN-<kebab-name>`, e.g. `r07-chilean-miners-rescue-2010`, lowercase a-z 0-9 and hyphens, unique.
- **hook**: ~100-160 chars, one sentence, the caption under the post. Vivid, specific, no spoilers of nothing.
- **desc**: ~150-240 chars, plain factual summary with place and exact year.
- **wiki**: the EXACT English Wikipedia article title that best matches the story (used to fetch the picture). It must be a real article with a photo if possible (a person, place, object or event page). Different from all your other stories.
- **body**: exactly 5 paragraphs separated by `\n\n`, 245-300 words total. Past tense, concrete nouns, dates, numbers. Paragraph 1 opens in a specific moment or sets who/what; last paragraph ends on a wider stakes or loose end, not a tidy summary. Hedge the unproven ("reportedly", "according to"). Dry wry aside at most once.

## Rules
1. Every event happened in **2000 or later** (up to early 2026 at most) and is REAL and well documented. No invented people, quotes, numbers. If you are not sure of a fact, use WebSearch/WebFetch to check it, or leave the fact out or hedge it. Never fabricate; swap the story if you cannot verify it.
2. Stay on YOUR theme (below) but vary the years across 2000-2026 and the countries across the world (not all US/UK). At most 12 of your 50 in one country.
3. Avoid the most over-told stories only if a less-told one exists; but fame is fine. Do not repeat events already in the app: run `node .rwork/check.mjs NN` often; it flags duplicate slugs/wiki titles across the repo and other agents and prints what to fix.
4. Only use a story if a real Wikipedia article exists for `wiki`.
5. Plain text only inside strings (no markdown); use straight apostrophes are fine; escape JSON properly. No em dashes or en dashes in body or title (use commas/periods); hyphens in words are fine.
6. Tone: gripping, factual, never graphic for its own sake. No political slant; attribute claims.

## Finish
`node .rwork/check.mjs NN` must print `ok`. Then reply with ONE line: the file path and the 5 stories whose facts you are least sure of (slug + why).
