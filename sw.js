
const CACHE_NAME = 'talkie-rj-v1.2.1';
const STATIC_ASSETS = [
  './index.html',
  './manifest.json',
  './index.tsx',
  './App.tsx',
  './types.ts'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(keys.map((key) => {
        if (key !== CACHE_NAME) return caches.delete(key);
      }));
    })
  );
  return self.clients.claim();
});

// Estrategia: Intentar red siempre para tener lo último, si falla ir a caché.
self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request)
      .catch(() => caches.match(e.request))
  );
});
