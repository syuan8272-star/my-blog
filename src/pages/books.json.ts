import { books } from '../data/books';

// Compact rows: [slug, short, author, hook, desc, concepts, takeaways, action]
export const GET = () =>
  new Response(JSON.stringify(books.map((b) => [b.slug, b.short, b.author, b.hook, b.desc, b.concepts, b.takeaways, b.action])), {
    headers: { 'Content-Type': 'application/json' },
  });
