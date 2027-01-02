# "How it works" cards: spec for writers

You write 50 cards into `.rwork/hw/hNN.jsonl` (NN = your number), one JSON object per line, exactly 50 lines. Use only your own scratch folder `.rwork/hw/workNN/` for scripts/drafts (never /tmp or other shared folders: other agents run at the same time). Check with `node .rwork/check-how.mjs NN` until it prints `ok`. No web access needed: write from what you know, but every fact must be one you are sure of. Keep numbers few and safe ("about", "roughly").

## What a card is
A short slideshow that explains how ONE everyday thing works, in the simplest words possible, like to a 5 year old. Topics are things people genuinely wonder about and have typed into a search box: Wi-Fi, planes, trench coats, clouds, why the sky is blue, the stock market, zippers, microwaves, GPS. NOT things nobody asks about. Pick topics that fit YOUR THEME (below), no two alike, each with a clear "how does it work" answer. Avoid politics, religion, anything contested.

## Fields (this order)
`{"slug":"hNN-wifi","name":"How does the internet travel through thin air?","thing":"Wi-Fi router","wiki":"Wi-Fi","slides":[{"t":"...","x":"...","q":"..."}, ...]}`
- slug: `hNN-` + lowercase words and digits, at most 60 chars.
- name: THE COVER: the attractive question people are curious about. 25-80 chars, ends with `?`, plain words, no dash characters (– —). Make it vivid and specific, not "How does X work?" every time. Vary the forms: "How does ...", "Why does ...", "What makes ...", "How can ...", "What happens when ...", "Why doesn't ...", "How do ... without ...". At most 15 of your 50 may start with "How does".
- thing: the object itself, at most 40 chars, for picture search.
- wiki: exact English Wikipedia article title for the thing. Its lead picture becomes the cover, so pick the article for the physical object (e.g. "Wi-Fi" is fine when the thing is a router; "Airliner" for planes). For abstract topics (stock market, inflation) pick the article whose lead image is a photo, e.g. "New York Stock Exchange". Must not repeat another card's wiki.
- slides: 5 to 10 objects `{t,x,q}`.

## Slide structure
1. Slide 1: INTRO. What the thing is and what it does, in 2-3 short sentences, ending with a question that leads into slide 2 (text MUST end with `?`).
2. Middle slides: one COMPONENT or STEP each, explaining how that part works. A quick title (t, 2-6 words, no colon/quote/question mark/dash) and the plain explanation in the words a 5 year old knows. Use a comparison to something a child knows (pond ripples, a flashlight, a hand out of a car window, a garden hose, a seesaw, a crowd in a hallway). Each slide should also make the reader wonder about the next.
3. Last slide: PUTTING IT ALL TOGETHER. Join the parts into one picture, then link it to real life: 2-3 things the reader has noticed ("that is why Wi-Fi is slower behind a wall"). 45+ words.
Use as many slides as the thing needs: 5-6 for a simple thing, 8-10 for a big one (stock market, internet, jet engine). Vary the count across your 50 cards; at least 10 cards should have 8 or more slides.

## Words
- Short sentences (aim for 6-14 words; the checker fails too many over 20). Everyday words only. If you must use a real term, say it after the child-size explanation ("This push is called lift").
- Concrete and friendly; second person ("you") is fine. No jokes that talk down, no baby talk, no "Imagine you are 5".
- Every slide 28-62 words and at most 350 characters if it has a picture; a slide with NO picture may run to 90 words and 540 characters.
- No dash characters (– —) anywhere in t or x. Ordinary hyphens inside words are fine. Do not repeat the same sentence in different cards.
- Simple is allowed to be slightly simplified, never false. If the honest answer is complicated, give the core idea and stop.

## Pictures (q)
`q` = 2-7 words to search Wikimedia Commons for a picture of that slide's idea. Use `""` (empty) when a picture adds nothing (most intro slides, abstract steps, the final slide). At least 2 slides per card need a picture (the cover picture is automatic and does not count). Prefer things that exist on Commons as real photos or diagrams: "jet engine cutaway", "cumulus cloud", "router antenna", "pond ripples", "lens diagram", "transistor macro". No repeats of q inside a card. Do NOT put the same q as another slide or as the thing itself (the cover already shows it).

## Example (abridged; yours are longer and vary)
{"slug":"h00-planes","name":"How does something this heavy stay in the sky?","thing":"Airliner","wiki":"Airliner","slides":[
{"t":"A flying elephant herd","x":"A big passenger plane weighs as much as about forty elephants. It has no flapping wings and nothing holding it up. Yet it floats above the clouds for hours. So what holds all that weight in the air?","q":""},
{"t":"The wing, a tilted hand","x":"Put your hand out of a car window and tilt it up a little. The wind pushes your hand up. A wing does the same thing. Moving air hits the tilted wing and gets pushed down, so the wing is pushed up. That push is called lift.","q":"airfoil lift diagram"},
{"t":"The engine, a giant fan","x":"A wing only lifts when air rushes past it, so the plane must move fast. The engine is a huge fan. It sucks air in and blasts it out the back. Like a balloon let go, the plane shoots forward. That push is called thrust.","q":"turbofan engine cutaway"},
...,
{"t":"Putting it all together","x":"Four pushes act on a plane. Thrust pushes it forward and drag pushes it back. Lift pushes it up and weight pulls it down. At take-off the engines push hard, the plane speeds up, and the wings make enough lift to win. That is why planes need a long runway, and why flaps come out when landing slowly.","q":""}]}

## Your checklist
50 different topics from your theme, 50 lines, `node .rwork/check-how.mjs NN` prints ok. Final reply: one short paragraph: the 5 facts you are least sure of (card + claim). Do not paste the cards in your reply.
