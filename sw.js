const prefix = 'joliday:' + self.registration.scope + ':';
const coreCache = prefix + 'core-15';
const dataCache = prefix + 'data-2';
const core = ['index.html', 'app.js?v=15','ui-locales.js?v=15', 'document-reader.html', 'editorial.css?v=13', 'journey.js?v=15', 'experiences.js?v=9', 'place-catalog.js?v=9', 'trip-film.js?v=9', 'city-cover.js?v=11', 'discover.js?v=13', 'offline-near.js?v=14', 'family-map-data.js?v=13', 'offline-demo.js?v=13', 'offline-qr.js', 'speech.js', 'joliday-coast.jpg',
  'cover-almaty-day.jpg', 'cover-almaty-night.jpg', 'cover-dubai-day.jpg', 'cover-dubai-night.jpg',
  'vault.html', 'vault-language.js', 'vault.js', 'vault.css', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-512.png'];
core.push('editorial.css'); // The isolated passport vault uses the unversioned stylesheet.
const scoped = file => new URL(file,self.registration.scope).href;
const coreUrls = new Set(core.map(scoped));
const pages = new Map(['index.html','vault.html','document-reader.html'].map(file=>[new URL(scoped(file)).pathname,scoped(file)]));
pages.set(new URL(self.registration.scope).pathname,scoped('index.html'));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(coreCache).then(cache => cache.addAll(core.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== coreCache && key !== dataCache)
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

async function cachedResource(request, name) {
  const cache = await caches.open(name);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok || (name===dataCache&&response.type==='opaque')) {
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
    event.respondWith(cachedResource(request, coreCache));
  } else if (request.destination==='image'&&url.origin==='https://upload.wikimedia.org') {
    event.respondWith(cachedResource(request, dataCache));
  }
});
