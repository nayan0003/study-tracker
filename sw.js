// Always tries the internet first, so your edits show up; uses the saved copy when offline
const CACHE = 'study-v1';
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || ![location.hostname, 'www.gstatic.com'].includes(url.hostname)) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    try {
      const res = await fetch(e.request, { cache: 'no-cache' });
      if (res.ok) cache.put(e.request, res.clone());
      return res;
    } catch (err) {
      const saved = await cache.match(e.request);
      if (saved) return saved;
      throw err;
    }
  }));
});
