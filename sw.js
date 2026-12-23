// Label Studio offline support: the app itself is fetched fresh when online (so updates arrive) and from the cache when offline.
// The bundled font files have a cache of their own that updates keep; the HEIC / QR helpers are saved with the app.
const CACHE = "label-studio-0.48.0", FONTS = "label-studio-fonts-1";
const CORE = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "CHANGELOG.md", "fonts/fonts.css", "libs/qrcode.js", "libs/jsQR.js", "libs/heic2any.min.js", "libs/emoji.json"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin && url.pathname.endsWith(".woff2")) { // font files never change: from the phone first
    e.respondWith(caches.match(req, { ignoreVary: true }).then(hit => hit || fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(FONTS).then(c => c.put(req, copy)); } return r; })));
  } else if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
  }
});
