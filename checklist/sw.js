/* 퐁이 출산 준비 노트 서비스 워커 — /pong-office/checklist/ 안에서만 동작 (오피스 캐시와 분리) */
const CACHE = 'pong-checklist-v14';
const SCOPE = '/pong-office/checklist/';
const SHELL = [
  './',
  './index.html',
  './styles.css?v=14',
  './app.js?v=14',
  './manifest.json?v=1',
  './assets/icon-192.png?v=1',
  './assets/icon-512.png?v=1',
  './assets/icon-maskable-512.png?v=1',
  './assets/apple-touch-icon.png?v=1',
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
        keys.filter((k) => k !== CACHE && k.indexOf('pong-checklist-') === 0).map((k) => caches.delete(k))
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
