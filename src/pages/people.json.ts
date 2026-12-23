import { people } from '../data/people';

// Compact rows: [slug, name, role, hook, sub, arc[[era,title,body]], tl, pb]
export const GET = () =>
  new Response(JSON.stringify(people.map((p) => [p.slug, p.name, p.role, p.hook, p.sub, p.arc.map((a) => [a.era, a.title, a.body]), [p.tl.title, ...p.tl.items], [p.pb.title, ...p.pb.items]])), {
    headers: { 'Content-Type': 'application/json' },
  });
