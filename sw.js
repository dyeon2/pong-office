/* 퐁이 오피스 서비스 워커 — 온라인이면 항상 최신, 오프라인이면 마지막 화면 */
const CACHE = 'pong-office-v102';
const SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './assets/office-bg.jpg?v=15',
  './assets/icon-192.png?v=16',
  './assets/icon-512.png?v=16',
  './assets/icon-maskable-512.png?v=16',
  './assets/apple-touch-icon.png?v=16',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()).catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // 퐁이 가계부(/pong-office/ledger/)는 자체 서비스 워커가 관리한다 — 오피스 캐시로 덮지 않음
  if (url.pathname.indexOf('/pong-office/ledger/') === 0) return;
  // 출산·혜택 체크리스트(/pong-office/checklist/)도 자체 서비스 워커가 관리한다
  if (url.pathname.indexOf('/pong-office/checklist/') === 0) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() =>
        caches.match(req).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
      )
  );
});
