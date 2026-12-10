// Guarda la app completa para que funcione sin internet.
// Si cambiás algún archivo, subí el número de versión para que el celu baje lo nuevo.
const VERSION = 'anclas-v1';
const FILES = [
  './', './index.html', './app.css', './manifest.webmanifest',
  './vendor/react.production.min.js', './vendor/react-dom.production.min.js', './vendor/htm.umd.js',
  './fonts/outfit-latin-500-normal.woff2', './fonts/outfit-latin-600-normal.woff2', './fonts/outfit-latin-700-normal.woff2',
  './fonts/figtree-latin-400-normal.woff2', './fonts/figtree-latin-500-normal.woff2', './fonts/figtree-latin-600-normal.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
