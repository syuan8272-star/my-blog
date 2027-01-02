export const cards = [];
export const C = (slug, name, thing, wiki, ...s) => cards.push({ slug: 'h04-' + slug, name, thing, wiki, slides: s.map(([t, x, q]) => ({ t, x, q: q || '' })) });
