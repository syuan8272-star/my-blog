// Usage: node scripts/fetch-media.mjs <slug> "<Wikimedia Commons search>" [--pick N] [--gif]
// Downloads a CC0 / public-domain / CC BY (no SA, no NC) file from Wikimedia Commons into
// assets/images/<slug>-480.jpg + <slug>-800.jpg (or assets/gifs/<slug>.gif, <1.5 MB), appends CREDITS.md,
// prints the candidates so the caller can judge relevance and retry with --pick N or another query.
import { execFileSync } from 'node:child_process';
import { mkdirSync, existsSync, writeFileSync, appendFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const [slug, query, ...rest] = process.argv.slice(2);
const pick = +(rest[rest.indexOf('--pick') + 1] || 0) * (rest.includes('--pick') ? 1 : 0);
const gif = rest.includes('--gif');
const root = new URL('../', import.meta.url).pathname;
const UA = { 'User-Agent': 'microlearning-media-fetch/1.0 (educational site)' };

async function get(url, bin) {
  for (let i = 0; i < 6; i++) {
    const r = await fetch(url, { headers: UA });
    if (r.ok) return bin ? Buffer.from(await r.arrayBuffer()) : r.json();
    if (r.status !== 429 && r.status < 500) throw new Error(r.status + ' ' + url);
    await sleep(1500 * (i + 1) + Math.random() * 1000);
  }
  throw new Error('retries exhausted ' + url);
}
const strip = (s = '') => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const okLicense = (l = '') => /^(cc0|pdm|public domain|pd\b|cc[- ]by[- ]\d)/i.test(l) && !/-sa|-nc|-nd|\bsa\b/i.test(l);

const api = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=20' +
  `&gsrsearch=${encodeURIComponent(query + (gif ? ' filetype:bitmap mime:image/gif' : ' filetype:bitmap'))}` +
  '&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=800';
const pages = Object.values((await get(api)).query?.pages || {}).sort((a, b) => a.index - b.index);
const cands = pages.map((p) => ({ p, i: p.imageinfo?.[0] })).filter(({ i }) => i && okLicense(i.extmetadata?.LicenseShortName?.value) &&
  (gif ? i.mime === 'image/gif' && i.size < 1.5e6 : /jpeg|png/.test(i.mime) && i.width >= 700));
if (!cands.length) { console.log('NO CANDIDATES for', query); process.exit(2); }
cands.forEach(({ p, i }, n) => console.log(`${n === pick ? '>' : ' '}${n}: ${p.title.slice(5)} | ${strip(i.extmetadata.ImageDescription?.value).slice(0, 90)}`));
const { p, i } = cands[pick] || cands[0];
const m = i.extmetadata;
mkdirSync(root + 'assets/images', { recursive: true }); mkdirSync(root + 'assets/gifs', { recursive: true });
let file;
if (gif) { file = `assets/gifs/${slug}.gif`; writeFileSync(root + file, await get(i.url, true)); }
else {
  file = `assets/images/${slug}-800.jpg`;
  writeFileSync(root + file, await get(i.thumburl, true));
  for (const w of [800, 480]) { // sips (macOS) resizes; w never exceeds the source width because thumburl is capped at 800
    const out = root + `assets/images/${slug}-${w}.jpg`;
    execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '72', '--resampleWidth', String(w), root + file, '--out', out], { stdio: 'ignore' });
  }
}
const row = `| ${slug} | ${p.title.slice(5)} | ${strip(m.Artist?.value) || 'Unknown'} | ${i.descriptionurl} | ${strip(m.LicenseShortName?.value)} |\n`;
const cr = root + 'CREDITS.md';
if (!existsSync(cr)) writeFileSync(cr, '# Credits\n\nMedia is downloaded locally from Wikimedia Commons (CC0, public domain or CC BY; attribution below).\n\n| File | Title | Creator | Source | License |\n|---|---|---|---|---|\n');
appendFileSync(cr, row);
console.log('SAVED', file, '<-', p.title.slice(5));
