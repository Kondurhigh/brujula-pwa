const CACHE_NAME = 'brujula-v1';
const FILES_TO_CACHE = ['./index.html', './manifest.json', './icon.svg'];

// Al instalar, guarda una copia local de la app
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

// Al activar, limpia versiones viejas guardadas
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
});

// Si no hay internet, sirve la copia guardada en vez de fallar
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
