// העלה את המספר בכל שינוי בקבצים, כדי שהאפליקציה תתעדכן אצל המשתמש
const VERSION = 'ashtrack-v2';
const ASSETS = ["./", "index.html", "support.js", "manifest.webmanifest", "vendor/react.production.min.js", "vendor/react-dom.production.min.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "fonts/caprasimo-latin-400-normal.woff2", "fonts/fonts.css", "fonts/heebo-hebrew-400-normal.woff2", "fonts/heebo-hebrew-700-normal.woff2", "fonts/heebo-hebrew-800-normal.woff2", "fonts/heebo-latin-400-normal.woff2", "fonts/heebo-latin-700-normal.woff2", "fonts/heebo-latin-800-normal.woff2", "fonts/secular-one-hebrew-400-normal.woff2", "fonts/secular-one-latin-400-normal.woff2", "fonts/space-grotesk-latin-700-normal.woff2"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).catch(() => (req.mode === 'navigate' ? caches.match('index.html') : Response.error()));
    })
  );
});
