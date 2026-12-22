const CACHE_NAME = 'atolye-pwa-v5';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './scene-intro-entry.jpeg',
  './scene-intro.jpeg',
  './scence-office.jpeg',
  './scene-interrogation.jpeg',
  './scene-autopsy.jpeg',
  './scene-lab.jpeg',
  './image_7d4fe9.jpg',
  './suspect-mert.png',
  './suspect-kerem.png',
  './suspect-selin.png',
  './evidence-solvent.jpeg',
  './evidence-safe.jpeg',
  './evidence-note.jpeg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
