# Task: write YouTube-style clickbait titles for stories (cover hooks)

Project /Users/syuan8272/Desktop/my-blog. Your input file lists 10 stories: {slug, file, old_hook}. Each story is a JSON line in `file` (field "body" = the full story, "hook" = current cover line). Read the FULL body of each (use a small node script to print one story at a time; never print huge outputs).

For each story write ONE new hook: a title in the style of top YouTube story channels (Fern, Magnates Media, Johnny Harris, Lemmino). The viewer sees only this line over a picture; it must make them need to read the story.

## How to write it (this is the point of the job)
- Do NOT rephrase or shorten the old hook. Read the whole story, find the single most shocking, ironic or emotionally gripping fact (often NOT in the old hook), and build the title around that.
- 5 to 12 words. Plain, punchy words. Concrete: use a number, an object, a name, or an extreme.
- Open a curiosity gap: promise the payoff but withhold it (the twist, the reason, the ending). Never spoil the ending.
- Useful shapes (vary them across your ten, do not use one pattern ten times): "The X That/Who Y" ; "How/Why ..." with a surprising premise ; contrast inside the title ("A Pig. A Feud. The Supreme Court.") ; a stake ("...and Nobody Noticed Until...") ; "The Real Reason ..." ; a bold superlative ("The Worst/Strangest/Deadliest ...") used only if the story supports it ; "He/She ... Then ..." ; a question that has a shocking answer.
- Capitalise Each Main Word. At most ONE ALL-CAPS word per title if it helps emphasis, many titles need none.
- No dashes of any kind (no em dash, en dash, hyphen used as a separator). Hyphens inside normal words are fine. No emoji, no hashtags, no quotation marks around the whole title.
- TRUE ONLY: every claim must be supported by the story body. Do not invent facts, numbers or quotes. If the story hedges (reportedly, according to one account, disputed), hedge too or pick a different fact. Do not say "never" / "nobody" / "first" / "only" unless the story says so.
- Sensational is fine, misleading is not.

## Output
Write the 10 hooks to the JSON file named in your prompt as an object {"slug": "hook", ...}, valid JSON. Final reply: the ten new hooks as "slug: hook", one per line, nothing else.
