# Task: rewrite the cover TITLE of every story in your chunk

Input: `.rwork/tt/inNN.txt`, one story per line: `slug || current title || hook || desc || first 500 chars of body`.
Output: `.rwork/tt/outNN.tsv`, one line per story, same order: `slug<TAB>new title`. Every input slug exactly once.

## What the new title is
One line of 9 to 15 words that tells the story's single most striking fact, the outcome or achievement the story is remembered for,
in the same style as these biography hooks the user approved:
- "A cowherd illiterate until 18 built the railway the world copied, gauge still used today"
- "After 27 publishers rejected his first book, a 50-word bet produced Green Eggs and Ham"
- "Fired at 39, he used his severance to build the terminal on every trading desk"
So: a concrete who/what, a turn, and the payoff, as a plain sentence fragment or sentence. Specific names, places and numbers beat adjectives.

## Rules
- 9 to 15 words, 95 characters or fewer. No dashes (no `-` between words, no `–` or `—`; hyphens inside a word like "12-year-old" are fine).
- No colon subtitles, no question marks, no "you won't believe", no ALL CAPS, no quotation marks around the whole title.
- Include the greatest achievement, result or twist of the story, not only the setup. Do not end on a teaser that hides it.
- Every claim must be supported by the line's hook, desc or body text. Do not add facts from memory. Keep hedges ("reportedly") out of the title; leave out what is unproven.
- Do not start two titles in your chunk with the same three words. Do not reuse the current title unchanged.
- Vary the sentence shapes across the chunk: past tense, present tense, "How ...", names first, thing first.

## Checker (must print ok before you finish)
`node .rwork/check-tt.mjs NN`
Finish with one line: the checker result, then the five titles you are least sure of and why.
