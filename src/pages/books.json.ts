import { books } from '../data/books';

// Compact rows: [slug, short, author, hook, desc, concepts, takeaways, sub, dt]
export const GET = () =>
  new Response(JSON.stringify(books.map((b) => [b.slug, b.short, b.author, b.hook, b.desc, b.concepts, b.takeaways, b.sub || '', b.dt || ''])), {
    headers: { 'Content-Type': 'application/json' },
  });
