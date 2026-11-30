const CACHE_KEY = 'aurelia_cloud_pwa_v2';
const CORE_FILES = ['./', './index.html', './manifest.webmanifest', './icon192.png', './icon512.png', './appleicon.png', './ogcover.jpg'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_KEY).then((cache) => cache.addAll(CORE_FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_KEY).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
