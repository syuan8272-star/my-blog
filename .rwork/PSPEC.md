# Task: write 50 NEW "place" slideshows for the DoomLearner app

You write ONE file `.rwork/pl/pNN.jsonl` (NN = your number): exactly 50 lines, one JSON object per line. Do NOT edit anything under `src/`. Read 2 lines of `src/data/places/a-trial.jsonl` first: that is the exact format. Each place is a single landmark or small-scale site (Eiffel Tower, Giant's Causeway, Old Faithful, Hagia Sophia), NOT a whole country, city, park or region (not "Petra" as a whole: use "Petra Treasury"; not "Yellowstone": use "Old Faithful").

## Fields (this order)
`{"slug","name","country","hook","wiki","slides":[{"t","x","q"}, ...]}`
- **slug**: `pNN-<kebab-name>`, lowercase a-z 0-9 hyphens, unique (e.g. `p09-angel-falls`).
- **name**: the place's common English name, max 40 chars (this is the cover text).
- **country**: `"City or area, Country"` (e.g. `"Paris, France"`), max 60 chars.
- **hook**: one sentence, 100-180 chars, the post caption. Vivid, specific, makes people want to go.
- **wiki**: the EXACT English Wikipedia article title of the place (its lead photo is the cover). Must exist with a photo; unique across the whole app (the checker compares).
- **slides**: 5 objects (minimum 4, maximum 5). Each is one REASON to visit:
  - **t**: quick eye-grabbing title, 2-6 words (e.g. "The Magical View", "The Tower That Was Meant to Go", "Lunch Under the Iron"). No colons, dashes, quotes or question marks.
  - **x**: 40-55 words, max 330 characters. A short, warm, concrete explanation of that reason: what you see or do, why it is special, a real number or fact, and why so many people come. Plain text, present tense for what visitors do, hedge shaky facts ("reportedly", "about"). One reason per slide, each a DIFFERENT angle: view, history, a surprising fact, something to do, food or a village nearby, best time, a legend, an engineering detail, wildlife.
  - **q**: 2-6 word Wikimedia Commons image search that would find a photo of THAT reason (not the same picture as the cover or another slide), e.g. "Petra Siq gorge", "Eiffel Tower at night lights". Use the place's proper name plus the specific thing shown.
  - The last slide may be a nearby extra ("Nearby: ...") but a photo of it must be findable.

## Rules
1. Real, well-known places with accurate facts. If unsure of a number, soften it ("about", "roughly") or drop it. No invented facts, quotes or records. Use web tools to check when you can.
2. Stay on YOUR theme; spread countries and continents widely. At most 8 of your 50 in one country.
3. Only places that have an English Wikipedia article with a photo. No two of your places in the same complex (not both "Colosseum" and "Roman Colosseum").
4. No dashes (en/em) in any text. Hyphens inside words are fine. Straight quotes only; escape JSON properly.
5. Tone: attractive, enthusiastic but honest, educates and encourages a visit. No hard sell, no "you must".
6. Run `node .rwork/check-places.mjs NN` until it prints `ok` (it flags duplicate slugs and wiki titles across the repo and other agents: replace those places).

## Finish
Reply with ONE line: the file path and the 5 places whose facts you are least sure of.
