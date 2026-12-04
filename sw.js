/* ANDIVIDUM INC. image cache: images load once, then come from local cache. */
var IMG_CACHE = 'andividum-img-v1';
var IMG_RE = /\.(?:jpe?g|png|webp|avif|gif|svg)(?:\?.*)?$/i;

self.addEventListener('install', function () { self.skipWaiting(); });

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k.indexOf('andividum-img-') === 0 && k !== IMG_CACHE;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  var url = new URL(req.url);
  var isImg = req.destination === 'image' || IMG_RE.test(url.pathname) ||
    url.hostname.endsWith('googleusercontent.com');
  if (!isImg) return;

  e.respondWith(
    caches.open(IMG_CACHE).then(function (cache) {
      return cache.match(req).then(function (hit) {
        if (hit) return hit; // cache-first
        return fetch(req).then(function (res) {
          // cache normal and opaque (cross-origin) successful responses
          if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
          return res;
        });
      });
    })
  );
});
