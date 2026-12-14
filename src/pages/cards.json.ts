import { allCards } from '../data/cards';

// Compact rows: [id, topic, sub, front, back, x]
export const GET = () =>
  new Response(JSON.stringify(allCards.map((c) => [c.id, c.topic, c.sub, c.front, c.back, c.x])), {
    headers: { 'Content-Type': 'application/json' },
  });
