const CACHE_NAME = 'dailyfuel-v3-9-0';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './version.json',
  './icons/dailyfuel.svg',
  './dailyfuel-v3.css',
  './dailyfuel-v3.js',
  './dailyfuel-universe.css',
  './dailyfuel-universe.js',
  './dailyfuel-coach.js',
  './family.html',
  './family.css',
  './family.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.all(APP_SHELL.map(async path => {
        const request = new Request(path, { cache: 'reload' });
        const response = await fetch(request);
        if (!response.ok) throw new Error('Failed to cache ' + path);
        await cache.put(path, response);
      })))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith('dailyfuel-') && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    try {
      // Prefer the current hosted files so an installed app does not stay
      // stuck on an older HTML/JS/CSS bundle after a GitHub Pages deployment.
      const freshRequest = new Request(request, { cache: 'no-store' });
      const response = await fetch(freshRequest);
      if (response && response.ok) {
        const copy = response.clone();
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, copy);
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        return (await caches.match('./index.html')) || Response.error();
      }
      return Response.error();
    }
  })());
});
