const CACHE = 'trinity-v1';

const PRECACHE = [
  '/',
  '/logo.PNG',
  '/neominds.png',
  '/claude.png',
  '/gemini.png',
  '/openclaw.png',
  '/rockstar.mp3',
];

/* ── Install: pre-cache shell assets ── */
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

/* ── Activate: purge old caches ── */
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* ── Fetch: cache-first for GET, network-only for everything else ── */
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  // Skip non-http requests (chrome-extension:// etc.)
  if (!e.request.url.startsWith('http')) return;

  // Network-first for navigation so fresh HTML is always served
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, clone));
          return res;
        })
        .catch(() => caches.match('/'))
    );
    return;
  }

  // Cache-first for static assets (images, fonts, JS, CSS)
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((res) => {
        if (!res || res.status !== 200 || res.type === 'opaque') return res;
        const clone = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, clone));
        return res;
      });
    })
  );
});
