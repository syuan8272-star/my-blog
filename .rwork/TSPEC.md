# Street-interview trivia: spec for question writers

You write 150 quiz questions into `.rwork/tq/tNN.jsonl` (NN = your number), one JSON object per line. Use only your own scratch folder `.rwork/tq/workNN/` (no /tmp). Check with `node .rwork/check-tq.mjs NN` until it prints ok. Write from your own knowledge; no web access needed.

## Style
These are the questions street interviewers on YouTube ask strangers for fun ("Jubilee", "Man on the street" quizzes, "Can you name...", "Which is bigger, Canada or the USA?", "Who was president of America in 2008?", "How many legs does a spider have?", "What is the capital of Australia?" (the classic wrong answer is Sydney), "True or false: the Great Wall of China is visible from space"). Mix very easy (everyone knows), medium, and a few "trap" questions where the popular answer is wrong. Friendly, short, spoken style. A cheerful stranger could answer in 5 seconds.

## Two kinds (exactly 100 of the first, 50 of the second)
1. Multiple choice: `{"q":"What is the capital of Australia?","a":["Canberra","Sydney","Melbourne","Perth"]}`. The CORRECT answer is ALWAYS `a[0]` (the app shuffles). Exactly 4 distinct choices of the same kind as the answer (countries with countries, years with years, people with people), plausible but clearly wrong.
2. True or false: `{"q":"Goldfish have a three second memory.","tf":false}`. Statements only (no question mark). About half must be false (between 20 and 30 of your 50 false). Famous myths make great false ones; surprising true facts make great true ones.

## Rules
- Timeless and certain: true today and on any day in 2027. No "current" president/champion/record holder, no prices, no "latest". Past office holders ("Who was US president in 2008?") are fine.
- One clearly correct answer. Avoid disputed facts, politics opinions, religion beliefs, and anything with two defensible answers. If a fact is commonly misstated, leave it out.
- Question at most 110 characters; each choice at most 28 characters. No dash characters (– —) anywhere. Use digits for numbers in choices ("206"), plain text.
- No picture or flag questions (the app makes flag questions itself). Do not ask "which of these flags".
- Every question must be different from the others in your file and not a rewording of one. Stay inside YOUR THEME so the eight writers do not overlap.
- Vary the answer types and wording: "Which...", "Who...", "How many...", "What colour...", "In which year...", "Name the...".

Final reply: one line only.
