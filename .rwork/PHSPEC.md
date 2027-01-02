# Task: rewrite the cover HOOK of every biography in your chunk

Input: `.rwork/ph/inNN.txt`, one person per line: `slug || name || role || current hook || breakthrough text || rise text || timeline items`.
Output: `.rwork/ph/outNN.tsv`, one line per person, same order: `slug<TAB>new hook`. Every input slug exactly once.

## What the new hook is
ONE line of 9 to 15 words that includes the person's single greatest achievement (the thing they are most known for), plus one human turn or contrast if it fits.
Approved examples:
- A cowherd illiterate until 18 built the railway the world copied, gauge still used today
- After 27 publishers rejected his first book, a 50-word bet produced Green Eggs and Ham
- Fired at 39, he used his severance to build the terminal on every trading desk
- A single mother on welfare wrote Harry Potter in cafés after twelve publishers said no
- A frail child refugee rejected by clubs won the 2018 Ballon d'Or, ending the Messi and Ronaldo era
Pattern: who they were at the start, the obstacle or turn, then the big achievement by name.

## Rules
- 9 to 15 words, 100 characters or fewer.
- Must name or clearly state the greatest achievement (the invention, title, work, office, record or prize).
- Use only facts supported by the line (current hook, texts, timeline). Do not add facts from memory. If the line does not state the achievement, use the best-supported one.
- No em or en dashes, no colons, no semicolons, no question marks, no quotation marks around the whole hook. Hyphens inside words are fine.
- Never start with the person's full name; refer to them as he, she, they, or by role ("A ..."). The name is already shown elsewhere.
- Do not start two hooks in your chunk with the same three words. Vary the shapes.
- Do not reuse the current hook unchanged.

## Checker (must print ok before you finish)
`node .rwork/check-ph.mjs NN`
Finish with one line: the checker result, then the five hooks you are least sure of and why (no need to paste all).
