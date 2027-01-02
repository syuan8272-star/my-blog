# Task: write a short title for every slide of every story in your chunk

Input `.rwork/st/inNN.txt`: for each story a header line `## slug | story title`, then numbered slide lines `1: text`, `2: text` ... (`¶` marks a paragraph break inside a slide).
Output `.rwork/st/outNN.tsv`: one line per story, in the same order: `slug<TAB>title1<TAB>title2<TAB>...` with exactly one title per numbered slide, in order.

## What a slide title is
A short label shown in small bold type above the slide text. It names what THIS slide is about, so a reader skimming only the titles can follow the story.
Good: "The Crash", "A Reluctant Emperor", "Ten Days in the Jungle", "The Note in the Bin", "Why It Failed", "Six Weeks Later".
- 2 to 5 words, 32 characters or fewer.
- Concrete and specific to the slide (a name, place, object, event or turn). Not generic ("Background", "Introduction", "Conclusion", "More Details", "The Story Continues", "Aftermath").
- Title Case. No period, colon, semicolon, question mark, exclamation mark, quotes, or dashes (hyphens inside a word are fine).
- Do not give away a twist that only appears in a LATER slide. Do not copy the story title. Do not use the same title twice in one story.
- Titles must follow the story order and agree with the slide text. Use only what the slide says.
- You are not rewriting the slide text. Only write titles.

## Checker (must print ok before you finish)
`node .rwork/check-st.mjs NN`
Finish with one line: the checker result and how many slides you titled. No need to list titles.
