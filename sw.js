/* ANDIVIDUM INC. cache.
   - Images: cache-first. Each image loads once, then comes from the local cache.
   - CSS / JS / fonts: stale-while-revalidate. Served instantly from cache, refreshed in the background.
   - HTML is never cached here, so content updates show up right away. */
var IMG_CACHE = 'andividum-img-v2';
var STATIC_CACHE = 'andividum-static-v1';
var IMG_RE = /\.(?:jpe?g|png|webp|avif|gif|svg|ico)(?:\?.*)?$/i;
var STATIC_RE = /\.(?:css|js|woff2?)(?:\?.*)?$/i;

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k.indexOf('andividum-') === 0 && k !== IMG_CACHE && k !== STATIC_CACHE;
      }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function cacheFirst(req) {
  return caches.open(IMG_CACHE).then(function (cache) {
    return cache.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        // cache normal and opaque (cross-origin) successful responses
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      });
    });
  });
}

function staleWhileRevalidate(req) {
  return caches.open(STATIC_CACHE).then(function (cache) {
    return cache.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  var url = new URL(req.url);
  var isImg = req.destination === 'image' || IMG_RE.test(url.pathname) ||
    url.hostname.endsWith('googleusercontent.com');
  if (isImg) { e.respondWith(cacheFirst(req)); return; }
  if (url.origin === self.location.origin && STATIC_RE.test(url.pathname)) {
    e.respondWith(staleWhileRevalidate(req));
  }
});
