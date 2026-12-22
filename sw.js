/* avtotest20 — oflayn rejim: ochilgan sahifa, rasm va savollar telefonda saqlanadi */
var V = 'at20-v8', IMG = 'at20-img-v1';
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V && k !== IMG; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
function netFirst(req) {
  return fetch(req).then(function (r) { if (r && (r.ok || r.type === 'opaque')) { var c = r.clone(); caches.open(V).then(function (ca) { ca.put(req, c); }); } return r; })
    .catch(function () { return caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then(function (m) { return m || Response.error(); }); });
}
function cacheFirst(req) {
  return caches.open(IMG).then(function (ca) { return ca.match(req).then(function (m) { if (m) return m; return fetch(req).then(function (r) { if (r && (r.ok || r.type === 'opaque')) ca.put(req, r.clone()); return r; }); }); });
}
self.addEventListener('fetch', function (e) {
  var req = e.request; if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (/googleapis|firebase|gstatic|google\.com|telegram|peerjs|livekit/.test(u.hostname)) return;
  var same = u.origin === self.location.origin;
  if (same && u.pathname.indexOf('/avtotest20/') !== 0) return;
  if (!same && !/texnikum1son\.uz$/.test(u.hostname)) return;
  if (/\.(apk|mp4|json)$/i.test(u.pathname)) return;
  if (/\.(jpg|jpeg|png|webp|gif|svg)$/i.test(u.pathname)) return e.respondWith(cacheFirst(req));
  e.respondWith(netFirst(req));
});
