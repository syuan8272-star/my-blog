// Network-first for GETs, falling back to cache. Pages/assets are cached as they're visited.
// shortcut: no precache, so a page works offline only after one online visit; bump V to purge old caches.
const V = 'v1';
const HOSTS = [self.location.host, 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
);

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || !HOSTS.includes(new URL(request.url).host)) return;
  e.respondWith(
    fetch(request)
      .then((res) => {
        if (res.ok || res.type === 'opaque') {
          const copy = res.clone();
          caches.open(V).then((c) => c.put(request, copy));
        }
        return res;
      })
      .catch(() => caches.match(request).then((hit) => hit || Response.error()))
  );
});
