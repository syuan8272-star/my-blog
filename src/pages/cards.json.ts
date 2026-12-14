import { allCards } from '../data/cards';

// Compact rows: [id, topic, sub, front, back]
export const GET = () =>
  new Response(JSON.stringify(allCards.map((c) => [c.id, c.topic, c.sub, c.front, c.back])), {
    headers: { 'Content-Type': 'application/json' },
  });
