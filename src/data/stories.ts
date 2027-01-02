// Stories live in src/data/stories/*.jsonl: {slug, hook, title?, desc, wiki, body}; title = cover title (fern/LEMMiNO style), hook = caption. Image: /assets/stories/<slug>.jpg (scripts/stories-images.mjs).
export type Story = { slug: string; hook: string; title?: string; desc: string; wiki: string; body: string; st?: string[] };
const files = import.meta.glob('./stories/*.jsonl', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
import { existsSync } from 'node:fs';
const hash = (s: string) => { let h = 5381; for (const c of s) h = (h * 33) ^ c.charCodeAt(0); return h >>> 0; };
const seen = new Set<string>();
// stable shuffle so eras and themes are mixed in the feed
export const stories: Story[] = Object.keys(files).sort()
  .flatMap((f) => files[f].split('\n').filter(Boolean).map((l) => JSON.parse(l) as Story))
  // a card must have hook, image, description and full text: anything incomplete is left out of the feed
  .filter((s) => s.hook && s.desc && s.body && existsSync(`public/assets/stories/${s.slug}.jpg`))
  .filter((s) => !seen.has(s.slug) && seen.add(s.slug))
  .sort((a, b) => hash(a.slug) - hash(b.slug));
