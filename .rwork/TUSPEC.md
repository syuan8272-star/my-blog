# Street-interview trivia, round 2: spec for question writers

You write 200 quiz questions into `.rwork/tu/uNN.jsonl` (NN = your number), one JSON object per line. Use only your own scratch folder `.rwork/tu/workNN/`. Check with `node .rwork/check-tu.mjs NN` until it prints ok. Write from your own knowledge; no web access needed.

## Style
These are the questions street interviewers on YouTube ask strangers for fun ("Can you name...", "Which is bigger, Canada or the USA?", "How many legs does a spider have?", "True or false: the Great Wall of China is visible from space"). Mix very easy (everyone knows), medium, and a few "trap" questions where the popular answer is wrong. Friendly, short, spoken style. A cheerful stranger could answer in 5 seconds.

## Two kinds (exactly 140 of the first, 60 of the second)
1. Multiple choice: `{"q":"What is the capital of Australia?","a":["Canberra","Sydney","Melbourne","Perth"]}`. The CORRECT answer is ALWAYS `a[0]` (the app shuffles). Exactly 4 distinct choices of the same kind as the answer, plausible but clearly wrong.
2. True or false: `{"q":"Goldfish have a three second memory.","tf":false}`. Statements only (no question mark). Between 24 and 36 of your 60 must be false. Famous myths make great false ones.

## Rules
- Timeless and certain: true today and on any day in 2027. No "current" champion/record holder, no prices, no "latest". Past office holders are fine.
- One clearly correct answer. Avoid disputed facts, opinions, religious beliefs, anything with two defensible answers.
- Question at most 110 characters; each choice at most 28 characters. No dash characters (– —) anywhere.
- NO flag or picture questions, and NO questions about which flag belongs to which country (the app makes those itself). Country capitals and geography with words are fine.
- Every question different from the others in your file and from the 1,200 existing ones (the checker catches exact repeats; also avoid the same fact reworded). Stay inside YOUR THEME so the ten writers do not overlap.
- Vary wording: "Which...", "Who...", "How many...", "What colour...", "In which year...", "Name the...".

## Themes (your NN picks yours)
01 world capitals, cities, rivers, mountains and landmarks (words only); 02 US and UK history, presidents, prime ministers, wars; 03 inventions, everyday science, household and technology; 04 animals, pets, insects, oceans and plants; 05 movies and TV shows (classic and famous, not recent); 06 music, bands, singers and celebrities (timeless facts); 07 sports, Olympics and games; 08 food, drink, cooking, brands and restaurants; 09 words, languages, idioms, books and authors; 10 mixed easy basics: numbers, colours, days, months, money, human body, space, time.

Final reply: one line only.
