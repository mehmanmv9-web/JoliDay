const prefix = 'joliday:' + self.registration.scope + ':';
const coreCache = prefix + 'core-21';
const core = ['index.html','city-guides.js?v=1','kz-ornament.svg','city/astana.webp','city/astana-night.webp','city/dubai.webp','city/dubai-night.webp','city/newyork.webp','city/newyork-night.webp','city/tashkent.webp','city/samarkand.webp','city/samarkand-square.webp','city/almaty.webp','city/almaty-night.webp', 'app.js?v=20','unified.js?v=1','unified.css?v=1','ui-locales.js?v=16', 'document-reader.html', 'editorial.css?v=20', 'joliday-logo-light.webp', 'joliday-logo-dark.webp', 'icon-192.png', 'icon-maskable-512.png', 'journey.js?v=18', 'experiences.js?v=10', 'place-catalog.js?v=10', 'trip-film.js?v=16', 'city-cover.js?v=18', 'discover.js?v=17', 'offline-near.js?v=14', 'family-map-data.js?v=14', 'offline-demo.js?v=17', 'offline-qr.js', 'speech.js', 'vault.html', 'vault-language.js', 'vault.js', 'vault.css', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-512.png'];
core.push('editorial.css'); // The isolated passport vault uses the unversioned stylesheet.
const scoped = file => new URL(file,self.registration.scope).href;
const coreUrls = new Set(core.map(scoped));
const pages = new Map(['index.html','city-guides.js?v=1','kz-ornament.svg','city/astana.webp','city/astana-night.webp','city/dubai.webp','city/dubai-night.webp','city/newyork.webp','city/newyork-night.webp','city/tashkent.webp','city/samarkand.webp','city/samarkand-square.webp','city/almaty.webp','city/almaty-night.webp','vault.html','document-reader.html'].map(file=>[new URL(scoped(file)).pathname,scoped(file)]));
pages.set(new URL(self.registration.scope).pathname,scoped('index.html'));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(coreCache).then(cache => cache.addAll(core.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== coreCache)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

async function offlineShell(request,page) {
  try {
    const response=await fetch(request);
    if(response.ok)return response;
  }catch{}
  const cache=await caches.open(coreCache);
  return (await cache.match(page)) || Response.error();
}

async function cachedResource(request) {
  const cache = await caches.open(coreCache);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) {
    await cache.put(request, response.clone()).catch(() => {});
  }
  return response;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (request.mode==='navigate'&&url.origin===self.location.origin&&pages.has(url.pathname)) {
    event.respondWith(offlineShell(request,pages.get(url.pathname)));
  } else if (coreUrls.has(url.href)) {
    event.respondWith(cachedResource(request));
  }
});
