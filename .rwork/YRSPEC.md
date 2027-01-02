# Task: date every story

Input `.rwork/yr/inNN.txt`, one story per line: `slug | title | description`.
Output `.rwork/yr/outNN.tsv`, one line per story in the same order: `slug<TAB>year`.

`year` is the calendar year in which the story's central event happened, as a plain integer: the year of its climax or decisive moment. For a story spanning years (a long siege, a hunt, a career) use the year it ended or peaked. Use negative numbers for BC (for example -44). If the description gives the year, use it. Otherwise use your own knowledge of the event. A story about something still going on uses the year of the event the story is built around, not today's date.
If you truly do not know, give your best estimate (never leave it blank or write words).

Checker (must print ok): `node .rwork/check-yr.mjs NN`. Final reply: one line, the checker result.
