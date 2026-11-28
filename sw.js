/* 果果食光 · 离线缓存（HTTP 部署时生效，file:// 打开会自动跳过）
   联网时优先拿最新文件，断网时回退到缓存，避免更新后看到旧页面。 */
const CACHE = 'guoguo-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/base.css',
  './css/home.css',
  './css/shop.css',
  './css/flow.css',
  './css/me.css',
  './css/extra.css',
  './js/util.js',
  './js/data-core.js',
  './js/merchants-1.js',
  './js/merchants-2.js',
  './js/merchants-3.js',
  './js/merchants-4.js',
  './js/merchants-5.js',
  './js/merchants-6.js',
  './js/merchants-7.js',
  './js/merchants-8.js',
  './js/store.js',
  './js/ui.js',
  './js/page-home.js',
  './js/page-shop.js',
  './js/page-checkout.js',
  './js/page-order.js',
  './js/page-ledger.js',
  './js/page-me.js',
  './js/app.js',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => {
      return caches.match(e.request, { ignoreSearch: true }).then((hit) => {
        if (hit) return hit;
        if (e.request.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 504 });
      });
    })
  );
});
