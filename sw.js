/* The Thinking Cap service worker: keeps the app working offline. It never touches your data, which lives encrypted in IndexedDB. */
const VERSION = 'thinking-cap-2.1.1';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './library/library.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './fonts/hyperbonnard.woff2', './fonts/roboto-400.woff2', './fonts/roboto-500.woff2', './fonts/roboto-ext-400.woff2', './fonts/roboto-ext-500.woff2', './fonts/roboto-500-italic.woff2', './fonts/roboto-ext-500-italic.woff2',
  './fonts/noto-arabic.woff2', './fonts/noto-sc.woff2', './fonts/noto-jp.woff2'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
/* The page and the library: try the network first, so updates arrive; fall back to the copy on the phone. Everything else: the phone's copy first. */
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const fresh = e.request.mode === 'navigate' || url.pathname.endsWith('/library/library.json');
  if (fresh) {
    const key = e.request.mode === 'navigate' ? './index.html' : './library/library.json';
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(key, copy)); } return r; }).catch(() => caches.match(key)));
    return;
  }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
