/**
 * 越南江山不動產 — 離線與桌面應用快取服務 (sw.js)
 * 採「網路優先、離線備援」策略：
 * 有網路時永遠載入您最新更新的建案資料；無網路時仍可正常開啟使用。
 */

const CACHE_NAME = 'giang-son-v11';
const APP_SHELL = [
  './',
  './index.html',
  './projects/masteri-ct2.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/data.js',
  './js/map-layers.js',
  './js/i18n.js',
  './js/app.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/logo-transparent.png',
  './assets/icons/logo-mark-transparent.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // 僅快取同源網站檔案（不攔截第三方地圖與即時匯率）
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
