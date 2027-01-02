import sys
for p in ['scripts/places-images.mjs','scripts/how-images.mjs']:
    s=open(p).read()
    def r(a,b):
        global s
        assert s.count(a)==1,(p,a)
        s=s.replace(a,b)
    # Openverse fallback when Commons finds nothing
    r("  if (!f) throw new Error('no image for: ' + q);\n  return f;",
"""  if (f) return f;
  // shortcut: Openverse (CC-licensed Flickr etc.) as second source; thumbnails only, no per-image licence check beyond what Openverse reports
  const ov = await (await get('https://api.openverse.org/v1/images/?page_size=10&q=' + encodeURIComponent(q))).json().catch(() => null);
  const o = (ov?.results || []).find((x) => x.thumbnail && !used.has('ov:' + x.id));
  if (!o) throw new Error('no image for: ' + q);
  return { t: 'ov:' + o.id, i: { thumburl: o.thumbnail, url: o.url, descriptionurl: o.foreign_landing_url, extmetadata: { Artist: { value: o.creator || '?' }, LicenseShortName: { value: 'CC ' + (o.license || '?').toUpperCase() } } } };""")
    r("for (const p of rows) {\n  const used = new Set();","async function doOne(p) {\n  const used = new Set();")
    r("  if (++n % 25 === 0) console.log(`${n}/${rows.length}`);\n}","  if (++n % 25 === 0) console.log(`${n}/${rows.length}`);\n}\nlet next = 0;\nawait Promise.all(Array.from({ length: 6 }, async () => { while (next < rows.length) await doOne(rows[next++]); }));")
    r("await sleep(150);","await sleep(50);")
    open(p,'w').write(s)
