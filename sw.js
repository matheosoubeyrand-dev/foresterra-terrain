/* FORESTERRA Terrain – mise en mémoire de l'appli : elle s'ouvre instantanément, même sans réseau. */
var V = 'foresterra-5184e4c981';
var FICHIERS = ['./', 'index.html', 'manifest.webmanifest', 'icone-180.png', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(FICHIERS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;   /* l'annexe Google n'est jamais mise en cache */
  if (r.mode === 'navigate') {
    e.respondWith(caches.match('index.html').then(function (m) { return m || fetch(r); }).catch(function () { return fetch(r); }));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(function (m) { return m || fetch(r); }));
});
