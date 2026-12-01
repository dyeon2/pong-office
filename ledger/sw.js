/* 퐁이 가계부 서비스 워커 — /pong-office/ledger/ 안에서만 동작 (오피스 캐시와 분리) */
const CACHE = 'pong-ledger-v5';
const SCOPE = '/pong-office/ledger/';
const SHELL = [
  './',
  './index.html',
  './styles.css?v=3',
  './app.js?v=4',
  './manifest.json?v=5',
  './assets/icon-192.png?v=5',
  './assets/icon-512.png?v=5',
  './assets/icon-maskable-512.png?v=5',
  './assets/apple-touch-icon.png?v=5',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE && k.indexOf('pong-ledger-') === 0).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.indexOf(SCOPE) !== 0) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req, { cache: 'reload' })
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      return res;
    }))
  );
});
