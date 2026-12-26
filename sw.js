const CACHE_VERSION = 'yunshang-douzhou-v4';
const APP_CACHE = `${CACHE_VERSION}-app`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './runtime/museum-runtime.js',
  './runtime/museum-runtime-global.js',
  './runtime/pwa.js',
  './runtime/museum-common.css',
  './01_landiao/olive_carving_v1.html',
  './02_yudiao/yudiao_V1.html',
  './03_zhubian/zhubian_V1.html',
  './04_piaose/piaose_V1.html',
  './05_douzhou_gucheng/douzhou_gucheng_V1.html',
  './06_dawuling/dawuling_V1.html',
  './07_tianmashan/tianmashan_V1.html',
  './08_lihuagu/lihuagu_V1.html',
  './09_sanhuali/sanhuali_V1.html',
  './10_huaixiangji/huaixiangji_V1.html',
  './11_laofen/laofen_V1.html',
  './12_chaiqiangfen/chaiqiangfen_V1.html',
  './13_dangzaiyu/dangzaiyu_V1.html',
  './14_dacheng_shanzha/dacheng_shanzha_V1.html',
  './15_heshui_paifen/heshui_paifen_V1.html',
  './01_landiao/V1.txt',
  './02_yudiao/V1.txt',
  './03_zhubian/V1.txt',
  './04_piaose/V1.txt',
  './05_douzhou_gucheng/V1.txt',
  './06_dawuling/V1.txt',
  './07_tianmashan/V1.txt',
  './08_lihuagu/V1.txt',
  './09_sanhuali/V1.txt',
  './10_huaixiangji/V1.txt',
  './11_laofen/V1.txt',
  './12_chaiqiangfen/V1.txt',
  './13_dangzaiyu/V1.txt',
  './14_dacheng_shanzha/V1.txt',
  './15_heshui_paifen/V1.txt',
  './16_liushuang_huadeng/V1.txt',
  './17_maan_zhuhai/V1.txt',
  './18_shigenshan/V1.txt',
  './19_xijiang_wenquan/V1.txt',
  './20_shoutaoci/V1.txt',
  './21_bojichui/V1.txt'
];

const CDN_ASSETS = [
  'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js',
  'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/controls/OrbitControls.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE)
      .then((cache) => cache.addAll([...APP_SHELL, ...CDN_ASSETS]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('yunshang-douzhou-') && ![APP_CACHE, RUNTIME_CACHE].includes(key))
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok && request.url.startsWith(self.location.origin)) {
      const cache = await caches.open(RUNTIME_CACHE);
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request);
    if (cached) return cached;
    throw error;
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response.ok || response.type === 'opaque') {
    const cache = await caches.open(RUNTIME_CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  const isCdnRequest = requestUrl.hostname === 'cdn.jsdelivr.net';
  const isNavigation = request.mode === 'navigate';

  if (isNavigation || requestUrl.origin === self.location.origin) {
    event.respondWith(networkFirst(request));
    return;
  }

  if (isCdnRequest) {
    event.respondWith(cacheFirst(request));
  }
});
