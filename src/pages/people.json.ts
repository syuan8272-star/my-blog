import { people } from '../data/people';

// Compact rows: [slug, name, role, hook, sub, stages[[era,title,body] x5 + shadow [\'\',title,body]], ops, tl, pb]
export const GET = () =>
  new Response(JSON.stringify(people.map((p) => [p.slug, p.name, p.role, p.hook, p.sub, [p.roots, p.early, p.break, p.crisis, p.rise].map((a) => [a.era, a.title, a.body]).concat([['', p.shadow.title, p.shadow.body]]), [p.ops.title, ...p.ops.items], [p.tl.title, ...p.tl.items], [p.pb.title, ...p.pb.items]])), {
    headers: { 'Content-Type': 'application/json' },
  });
