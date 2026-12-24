// Usage: node scripts/people-images.mjs   -> downloads a <=960px jpg per concept card to public/assets/people/<slug>.jpg (skips existing),
//        appends credits to CREDITS.md, and lists stories that still have no image.
// Wikipedia lead image of the first `wiki` title that has one; else a Commons search for `imgq`.
import { readFileSync, writeFileSync, appendFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
const dir = new URL('../src/data/people/', import.meta.url).pathname;
const out = new URL('../public/assets/people/', import.meta.url).pathname;
const credits = new URL('../CREDITS.md', import.meta.url).pathname;
const UA = { 'User-Agent': 'story-images-script/1.0 (static site build)' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rows = readdirSync(dir).filter((f) => f.endsWith('.jsonl')).flatMap((f) => readFileSync(dir + f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)));
mkdirSync(out, { recursive: true });
const todo = rows.filter((s) => !existsSync(out + s.slug + '.jpg'));
console.log(`${rows.length} people, ${todo.length} need images`);

// Wikimedia answers 429 with plain text: back off and retry
async function get(url, tries = 8) {
  for (let i = 0; ; i++) {
    const r = await fetch(url, { headers: UA });
    if (r.status !== 429 || i >= tries) return r;
    await sleep(3000 * (i + 1));
  }
}
// the API also answers HTTP 200 with {error: ...busy/ratelimit}: wait and retry instead of treating it as "no result"
const api = async (host, params) => {
  for (let i = 0; ; i++) {
    const r = await get(`https://${host}/w/api.php?format=json&${params}`);
    let j; try { j = JSON.parse(await r.text()); } catch { j = null; } // rate-limit replies are plain text, not JSON
    const busy = !j || /busy|ratelimit|maxlag/i.test(j.error?.code || '');
    if (!busy) return j;
    if (i >= 10) throw new Error('api busy');
    await sleep(6000 * (i + 1));
  }
};
const clean = (v) => (v?.value || '?').replace(/<[^>]*>/g, '').replace(/\|/g, '/').trim();
const credit = (s, file, e, url) => appendFileSync(credits, `| people/${s.slug} | ${file} | ${clean(e.Artist)} | ${url} | ${clean(e.LicenseShortName)} |\n`);
async function save(s, url) {
  const r = await get(url);
  if (!r.ok) throw new Error('download ' + r.status);
  writeFileSync(out + s.slug + '.jpg', Buffer.from(await r.arrayBuffer()));
}

// 1) batch: Wikipedia lead images, 50 titles per request
const lead = {};
const allTitles = [...new Set(todo.flatMap((s) => s.wiki))]; // the API takes at most 50 titles per request
for (let i = 0; i < allTitles.length; i += 50) {
  const titles = allTitles.slice(i, i + 50);
  const j = await api('en.wikipedia.org', 'action=query&redirects=1&prop=pageimages&piprop=thumbnail|name&pithumbsize=960&titles=' + encodeURIComponent(titles.join('|')));
  const alias = {}; // normalized/redirected title -> requested title
  for (const t of titles) alias[t] = t;
  for (const n of j.query?.normalized || []) alias[n.to] = Object.keys(alias).find((k) => alias[k] === n.from) || n.from;
  for (const n of j.query?.redirects || []) alias[n.to] = alias[n.from] || n.from;
  for (const p of Object.values(j.query?.pages || {})) if (p.thumbnail?.source?.includes('/wikipedia/commons/')) lead[alias[p.title] || p.title] = { url: p.thumbnail.source, file: p.pageimage };
  await sleep(500);
}
console.log('lead images found: ' + Object.keys(lead).length + ' of ' + todo.length);

// 2) per story: download the lead image, else search Commons
const fails = [];
let n = 0;
async function one(s) {
  try {
    const l = s.wiki.map((t) => lead[t]).find(Boolean);
    if (l) {
      await save(s, l.url);
      const m = await api('commons.wikimedia.org', 'action=query&prop=imageinfo&iiprop=extmetadata|url&titles=' + encodeURIComponent('File:' + l.file));
      const ii = Object.values(m.query?.pages || {})[0]?.imageinfo?.[0];
      credit(s, l.file.replace(/_/g, ' '), ii?.extmetadata || {}, ii?.descriptionurl || 'https://commons.wikimedia.org/wiki/File:' + l.file);
    } else {
      const m = await api('commons.wikimedia.org', 'action=query&generator=search&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=960&gsrsearch=' + encodeURIComponent(s.imgq + ' filetype:bitmap'));
      const f = Object.values(m.query?.pages || {}).sort((a, b) => a.index - b.index).map((p) => ({ t: p.title, i: p.imageinfo?.[0] })).find((x) => x.i && /^image\/(jpeg|png)$/.test(x.i.mime));
      if (!f) throw new Error('no image found');
      await save(s, f.i.thumburl || f.i.url);
      credit(s, f.t.replace('File:', ''), f.i.extmetadata || {}, f.i.descriptionurl);
    }
  } catch (e) { fails.push(`${s.slug}\t${s.wiki.join(' / ')}\t${e.message}`); }
  if (++n % 50 === 0) console.log(`${n}/${todo.length}`);
}
const q = [...todo];
await Promise.all(Array.from({ length: 1 }, async () => { for (let s; (s = q.shift()); ) { await one(s); await sleep(150); } }));
console.log(fails.join('\n') + `\n${rows.length - fails.length - todo.length + todo.length - fails.length >= 0 ? '' : ''}done: ${fails.length} people still without an image`);
