// Speichert Lernmon am Gerät, damit es auch ohne Internet läuft.
const CACHE = 'lernmon-v10';
const DATEIEN = ['./', './index.html', './stil.css', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png',
  './abgleich.js', './kern.js', './wesen.js', './karten.js', './kampf.js', './bilder.js', './ton.js', './uebungen.js', './app.js',
  './mathe.js', './deutsch.js', './lesen.js', './lesen-bingo.js', './sach.js', './englisch.js', './musik.js', './konzentration.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Zuerst aus dem Netz (damit Neuerungen ankommen), ohne Netz aus dem Speicher.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request.url, { cache: 'no-cache' }).then(r => {
      const kopie = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, kopie));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
