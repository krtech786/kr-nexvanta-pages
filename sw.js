const CACHE = 'nexvanta-v2';
// GitHub Pages project sites serve the app under /<repo>/, so cache keys
// must be derived from the service-worker registration scope instead of
// the origin root. On a custom domain the scope is '/'.
const SCOPE = new URL(self.registration.scope);
const BASE = SCOPE.pathname.endsWith('/') ? SCOPE.pathname : `${SCOPE.pathname}/`;
const CORE = [BASE, `${BASE}manifest.webmanifest`, `${BASE}icons/icon.svg`];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Network-first for API and navigations, cache-first for static assets.
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then((res) => {
        // Only cache a successful app shell; GitHub Pages returns 404 for
        // deep links (the 404.html bounce then restores the route).
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(BASE, copy));
        }
        return res;
      }).catch(() => caches.match(BASE)),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((res) => {
      if (res.ok && (url.pathname.startsWith(`${BASE}assets/`) || url.pathname.startsWith(`${BASE}icons/`))) {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
      }
      return res;
    })),
  );
});
