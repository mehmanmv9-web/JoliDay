const prefix = 'joliday:' + self.registration.scope + ':';
const coreCache = prefix + 'core-13';
const dataCache = prefix + 'data-1';
const core = ['index.html', 'editorial.css?v=13', 'journey.js?v=13', 'experiences.js?v=9', 'place-catalog.js?v=9', 'trip-film.js?v=9', 'city-cover.js?v=11', 'discover.js?v=13', 'offline-near.js?v=12', 'family-map-data.js?v=13', 'offline-demo.js?v=13', 'offline-qr.js', 'speech.js', 'joliday-coast.jpg',
  'cover-almaty-day.jpg', 'cover-almaty-night.jpg', 'cover-dubai-day.jpg', 'cover-dubai-night.jpg',
  'vault.html', 'vault-language.js', 'vault.js', 'vault.css', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-512.png'];
core.push('editorial.css'); // The isolated passport vault uses the unversioned stylesheet.
const indexUrl = new URL('index.html', self.registration.scope).href;
const vaultUrl = new URL('vault.html', self.registration.scope).href;
const coreUrls = new Set(core.map(file => new URL(file, self.registration.scope).href));
const resources = /(^|\.)(unpkg\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com|wikimedia\.org)$/;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(coreCache).then(cache => cache.addAll(core.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== coreCache && key !== dataCache)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

async function offlineShell(request) {
  const cache = await caches.open(coreCache);
  try {
    const response = await fetch(request);
    if (response.ok) return response;
  } catch (error) {
    // The installed app shell covers loss of connectivity.
  }
  const page = new URL(request.url).pathname === new URL(vaultUrl).pathname ? vaultUrl : indexUrl;
  return (await cache.match(page)) || Response.error();
}

async function cachedResource(request, name) {
  const cache = await caches.open(name);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok || response.type === 'opaque') {
    await cache.put(request, response.clone()).catch(() => {});
  }
  return response;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (request.mode === 'navigate' && url.href.startsWith(self.registration.scope)) {
    event.respondWith(offlineShell(request));
  } else if (coreUrls.has(url.href)) {
    event.respondWith(cachedResource(request, coreCache));
  } else if (resources.test(url.hostname)) {
    event.respondWith(cachedResource(request, dataCache));
  }
});
