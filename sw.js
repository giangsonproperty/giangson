/**
 * 越南江山不動產 — 離線與桌面應用快取服務 (sw.js)
 * 採「網路優先、離線備援」策略：
 * 有網路時永遠載入您最新更新的建案資料；無網路時仍可正常開啟使用。
 */

const CACHE_NAME = 'giang-son-v60';
const APP_SHELL = [
  './',
  './index.html',
  './ebooks/ebook-shared.css',
  './ebooks/ebook-shared.js',
  './ebooks/hcmc-property-guide-2026.html',
  './ebooks/vietnam-tax-legal-guide.html',
  './assets/ebooks/cover-guide-2026.jpg',
  './assets/ebooks/cover-tax-legal.jpg',
  './projects/project-shared.css',
  './projects/project-shared.js',
  './projects/tt-genesis.html',
  './projects/masteri-ct2.html',
  './projects/sarene-savila-sala.html',
  './projects/vinhomes-ky-hoa.html',
  './projects/celesta-gold.html',
  './projects/ct6-lumiere-global-city.html',
  './projects/metronas-thu-thiem.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/data.js',
  './js/rentals-data.js',
  './rentals.html',
  './js/map-layers.js',
  './js/i18n.js',
  './js/app.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/logo-transparent.png',
  './assets/icons/logo-mark-transparent.png',
  './assets/about/hero-bg.jpg',
  './assets/about/office-story.jpg',
  './assets/about/core-team.png',
  './assets/about/skyline-bg.jpg'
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
  if (url.origin !== self.location.origin) return;

  const isDocOrCode = req.mode === 'navigate' || /\.(html|js|css)$/i.test(url.pathname) || url.pathname.endsWith('/');
  const netReq = isDocOrCode ? new Request(req, { cache: 'no-cache' }) : req;

  event.respondWith(
    fetch(netReq)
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
