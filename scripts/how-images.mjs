// Usage: node scripts/places-images.mjs [slug-prefix]  -> public/assets/how/<slug>.jpg (Wikipedia lead image of `wiki`, else Commons search)
//   and <slug>-<n>.jpg for slide n (Commons search `q`, never the same file twice in one place). Skips existing, appends credits to CREDITS.md.
import { readFileSync, writeFileSync, appendFileSync, existsSync, readdirSync } from 'node:fs';
const dir = new URL('../src/data/how/', import.meta.url).pathname;
const out = new URL('../public/assets/how/', import.meta.url).pathname;
const credits = new URL('../CREDITS.md', import.meta.url).pathname;
const UA = { 'User-Agent': 'how-images-script/1.0 (static site build)' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const only = process.argv[2] || '';
const rows = readdirSync(dir).filter((f) => f.endsWith('.jsonl')).flatMap((f) => readFileSync(dir + f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l))).filter((p) => p.slug.startsWith(only));
async function get(url, tries = 8) {
  for (let i = 0; ; i++) {
    const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(30000) });
    if (r.status === 429) console.log('429', url.slice(8, 60), i);
    if (r.status !== 429 || i >= tries) return r;
    await sleep(3000 * (i + 1));
  }
}
const api = async (host, params) => {
  for (let i = 0; ; i++) {
    const r = await get(`https://${host}/w/api.php?format=json&${params}`);
    let j; try { j = JSON.parse(await r.text()); } catch { j = null; }
    if (j && !/busy|ratelimit|maxlag/i.test(j.error?.code || '')) return j;
    if (i >= 10) throw new Error('api busy');
    await sleep(6000 * (i + 1));
  }
};
const clean = (v) => (v?.value || '?').replace(/<[^>]*>/g, '').replace(/\|/g, '/').trim();
const credit = (name, file, e, url) => appendFileSync(credits, `| how/${name} | ${file} | ${clean(e.Artist)} | ${url} | ${clean(e.LicenseShortName)} |\n`);
async function save(name, url) {
  const r = await get(url);
  if (!r.ok) throw new Error('download ' + r.status);
  writeFileSync(out + name + '.jpg', Buffer.from(await r.arrayBuffer()));
}
// first jpeg/png Commons result for a search that is not in `used`
async function search(q, used) {
  const m = await api('commons.wikimedia.org', 'action=query&generator=search&gsrnamespace=6&gsrlimit=10&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=960&gsrsearch=' + encodeURIComponent(q));
  const f = Object.values(m.query?.pages || {}).sort((a, b) => a.index - b.index).map((p) => ({ t: p.title, i: p.imageinfo?.[0] })).find((x) => x.i && /^image\/(jpeg|png|svg\+xml)$/.test(x.i.mime) && !used.has(x.t));
  if (f) return f;
  // shortcut: Openverse (CC-licensed Flickr etc.) as second source; thumbnails only, no per-image licence check beyond what Openverse reports
  const ov = await (await get('https://api.openverse.org/v1/images/?page_size=10&q=' + encodeURIComponent(q))).json().catch(() => null);
  const o = (ov?.results || []).find((x) => x.thumbnail && !used.has('ov:' + x.id));
  if (!o) throw new Error('no image for: ' + q);
  return { t: 'ov:' + o.id, i: { thumburl: o.thumbnail, url: o.url, descriptionurl: o.foreign_landing_url, extmetadata: { Artist: { value: o.creator || '?' }, LicenseShortName: { value: 'CC ' + (o.license || '?').toUpperCase() } } } };
}
const fails = [];
let n = 0;
async function doOne(p) {
  const used = new Set();
  try {
    if (!existsSync(out + p.slug + '.jpg')) {
      const j = await api('en.wikipedia.org', 'action=query&redirects=1&prop=pageimages&piprop=thumbnail|name&pithumbsize=960&titles=' + encodeURIComponent(p.wiki));
      const pg = Object.values(j.query?.pages || {})[0];
      if (pg?.thumbnail?.source?.includes('/wikipedia/commons/')) {
        await save(p.slug, pg.thumbnail.source);
        used.add('File:' + pg.pageimage.replace(/_/g, ' '));
        const m = await api('commons.wikimedia.org', 'action=query&prop=imageinfo&iiprop=extmetadata|url&titles=' + encodeURIComponent('File:' + pg.pageimage));
        const ii = Object.values(m.query?.pages || {})[0]?.imageinfo?.[0];
        credit(p.slug, pg.pageimage.replace(/_/g, ' '), ii?.extmetadata || {}, ii?.descriptionurl || '');
      } else {
        const f = await search(p.thing, used);
        await save(p.slug, f.i.thumburl || f.i.url); used.add(f.t); credit(p.slug, f.t.replace('File:', ''), f.i.extmetadata || {}, f.i.descriptionurl);
      }
    }
  } catch (e) { fails.push(`${p.slug}\tcover\t${e.message}`); console.log('fail', p.slug, e.message); }
  for (const [k, s] of [].entries()) { // shortcut: slides carry no pictures any more, covers only
    const name = `${p.slug}-${k + 1}`;
    if (existsSync(out + name + '.jpg')) continue;
    try { const f = await search(s.q, used); await save(name, f.i.thumburl || f.i.url); used.add(f.t); credit(name, f.t.replace('File:', ''), f.i.extmetadata || {}, f.i.descriptionurl); }
    catch (e) { fails.push(`${name}\t${e.message}`); console.log('fail', name, e.message); }
    await sleep(50);
  }
  if (++n % 25 === 0) console.log(`${n}/${rows.length}`);
}
let next = 0;
await Promise.all(Array.from({ length: 6 }, async () => { while (next < rows.length) await doOne(rows[next++]); }));
console.log(fails.join('\n') + `\ndone: ${fails.length} pictures missing`);
