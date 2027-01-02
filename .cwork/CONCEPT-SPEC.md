# Content brief: 50 NEW "concept cards" for the DoomLearner app (round 3)

Project: /Users/syuan8272/Desktop/my-blog (run commands from there). You write ONE new file: src/data/concepts/n9-<NN>.jsonl (NN in your prompt). Touch nothing else, run no git commands. Keep any helper files inside /Users/syuan8272/Desktop/my-blog/.cwork/ (not /tmp).

## The goal
The reader opens the app to learn something USEFUL for their own life. Every card must be a real, recognised, practical concept (mental model, technique, rule of thumb, framework, effect, bias, habit, law, principle, skill) the reader can apply this week. No obscure academic trivia, no concepts that are only interesting but not usable.

## Non-negotiables
- ACCURATE. Don't invent concepts, attributions, studies or numbers. If origin is disputed, don't state it or say "often attributed to".
- Write EVERY card yourself, individually, with a distinct relatable example. No templates/scripts that generate text. No two cards may share the same example scenario.
- NO OVERLAP. 1,962 cards already exist (list of names: .cwork/existing-concepts.txt, grep it before writing each card: `grep -i "keyword" .cwork/existing-concepts.txt`). Other agents write other files at the same time. One card per concept across the WHOLE set; near-synonyms and renamed versions of the same idea count as overlap (e.g. "Occam's Razor" vs "Law of Parsimony"). Stay inside your assigned topic area so you don't collide with other agents. If an idea is already covered, pick another one.
- Tone: short, sweet, punchy, attention-grabbing, plain everyday words for a layman. Second person ("you"). NOT paragraphs. Point form is welcome (separate points with \n).

## Card format (one JSON object per line), fields exactly
{"slug","name","topic","hook","def","ex","why","apply","wiki","imgq"}
- slug: kebab-case of name, a-z 0-9 hyphens.
- name: 3-60 chars, the concept as people know it.
- topic: 3-28 chars, the field, 1-3 words.
- hook: 25-90 chars. Cover line: curiosity, surprising claim or tiny story. Not a definition.
- def: 50-190 chars. Short, non-technical definition. One or two short sentences.
- ex: 110-300 chars. A REAL-WORLD example the reader has probably seen or lived (school, work, shopping, phones, family, sports, news, famous true cases). Concrete and relatable. May use 2-3 point-form lines separated by \n.
- why: 50-170 chars. How the concept is operating in that example.
- apply: array of 3 or 4 strings, each 20-85 chars: concrete, imperative things to do this week (start with a verb).
- wiki: array of 1-3 English Wikipedia article titles that could supply a PICTURE: first the concept's own article (exact title) if it exists, then fallbacks such as the person who coined it or a famous related subject (people, places, objects, events have lead photos).
- imgq: 2-5 word Wikimedia Commons image search phrase for a related PHOTO (concrete, visual, e.g. "alarm clock").
These length limits are hard limits (each card must fit a phone slide).

## Workflow
1. Look at 2-3 existing cards for voice: `head -n 3 src/data/concepts/n8-05.jsonl`.
2. Choose your 50 concepts inside your topic area (list them first in .cwork/n9-<NN>.plan.txt, each checked against existing-concepts.txt).
3. Write in batches of ~5 with a heredoc `cat >> src/data/concepts/n9-<NN>.jsonl <<'EOF' ... EOF` (valid JSON per line; escape quotes; \n for line breaks inside strings).
4. After each couple of batches run BOTH: `node scripts/check-concepts.mjs src/data/concepts/n9-<NN>.jsonl` and `node scripts/check-concept-overlap.mjs src/data/concepts/n9-<NN>.jsonl`. Fix every problem (replace the card if it overlaps; "near-identical words" hits are real hits unless the two ideas are clearly different, then keep).
5. At exactly 50 cards with both checkers clean, reread your 10 weakest cards as a critical editor and improve them (sharper hook, more vivid real example, fewer filler words). Re-run both checkers.
6. Final reply: ONE short paragraph: file, count, anything you replaced, and any facts you were unsure of.
