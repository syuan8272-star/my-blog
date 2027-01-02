# Task: a short title for the description slide of every book in your chunk

Input `.rwork/bd/inNN.txt`, one book per line: `slug | book title | gray subtitle | description`.
Output `.rwork/bd/outNN.tsv`, one line per book in the same order: `slug<TAB>short title`.

The description is the second slide of the book, shown under a small bold title. Write that title: it names what the description tells the reader about this book.
- 2 to 4 words, 28 characters or fewer, Title Case.
- Specific to THIS book's central idea or promise, for example "Why Startups Avoid Competition", "The Case Against Sugar", "A Guide to Deep Focus". Not generic ("Overview", "Summary", "About the Book", "What It Is", "Introduction", "The Big Idea").
- No period, colon, semicolon, question mark, exclamation mark, quotes, or dashes (hyphens inside a word are fine).
- Do not copy the book title or the gray subtitle, and do not use the same title for two books in your chunk.
- Use only what the description says.

Checker (must print ok): `node .rwork/check-bd.mjs NN`. Final reply: one line, the checker result.
