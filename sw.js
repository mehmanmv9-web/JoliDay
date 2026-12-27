const prefix = 'joliday:' + self.registration.scope + ':';
const coreCache = prefix + 'core-24';
const core = ['index.html','city-guides.js?v=1','kz-ornament.svg','city/astana.webp','city/astana-night.webp','city/dubai.webp','city/dubai-night.webp','city/newyork.webp','city/newyork-night.webp','city/tashkent.webp','city/samarkand.webp','city/samarkand-square.webp','city/almaty.webp','city/almaty-night.webp', 'app.js?v=21','unified.js?v=2','unified.css?v=2','family-style.css?v=2','tour-editor.js?v=1','tour-editor.css?v=1','city/astana-mosque.webp','ui-locales.js?v=16', 'document-reader.html', 'editorial.css?v=20', 'joliday-logo-light.webp', 'joliday-logo-dark.webp', 'icon-192.png', 'icon-maskable-512.png', 'journey.js?v=20', 'experiences.js?v=10', 'place-catalog.js?v=10', 'trip-film.js?v=16', 'city-cover.js?v=19', 'discover.js?v=18', 'offline-near.js?v=14', 'family-map-data.js?v=14', 'offline-demo.js?v=17', 'offline-qr.js', 'speech.js', 'vault.html', 'vault-language.js', 'vault.js', 'vault.css', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-512.png'];
core.push('editorial.css','privacy.html'); // The isolated passport vault uses the unversioned stylesheet.
const scoped = file => new URL(file,self.registration.scope).href;
// Only first-party public app assets; never cache arbitrary URL, map tiles, third-party APIs or personal data.
const extras = ['city/astana-mosque.webp','city/almaty-old.webp','city/dubai-souk.webp','city/newyork-fifth.webp','city/tashkent-dome.webp','city/tashkent-hotel.webp','city/samarkand-evening.webp'];
const offlineAssets = [...new Set([...core,...extras])];
const coreUrls = new Set(offlineAssets.map(scoped));
const pages = new Map(['index.html','city-guides.js?v=1','kz-ornament.svg','city/astana.webp','city/astana-night.webp','city/dubai.webp','city/dubai-night.webp','city/newyork.webp','city/newyork-night.webp','city/tashkent.webp','city/samarkand.webp','city/samarkand-square.webp','city/almaty.webp','city/almaty-night.webp','vault.html','document-reader.html','privacy.html'].map(file=>[new URL(scoped(file)).pathname,scoped(file)]));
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

/* Explicit offline pack: exact active worker's allowlist + cache verification.
   Client supplies a command only, never URLs or trip data. */
let offlineDownloadTask=null;
const offlineListeners=new Set();
async function offlineManifestStatus(){
 const cache=await caches.open(coreCache);
 const present=await Promise.all(offlineAssets.map(async file=>{
  const response=await cache.match(scoped(file));
  return Boolean(response&&response.ok&&response.type!=='opaque');
 }));
 const ready=new Set(offlineAssets.filter((_,i)=>present[i]));
 return {protocol:1,version:coreCache,done:ready.size,total:offlineAssets.length,coreReady:core.every(file=>ready.has(file)),allReady:ready.size===offlineAssets.length,missing:offlineAssets.filter(file=>!ready.has(file))};
}
async function downloadOfflineManifest(){
 const initial=await offlineManifestStatus(),cache=await caches.open(coreCache);
 const started=Date.now(),failed=[];
 let done=initial.done;
 const announce=()=>{
  for(const port of offlineListeners){try{port.postMessage({kind:'progress',done,total:offlineAssets.length,failed:failed.length})}catch{}}
 };
 announce();
 // Cache just three known assets at once. Stop retrying after a bounded period.
 for(let i=0;i<initial.missing.length;i+=3){
  if(Date.now()-started>80000){failed.push(...initial.missing.slice(i));break;}
  await Promise.all(initial.missing.slice(i,i+3).map(async file=>{
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
   try{
    const url=scoped(file),response=await fetch(new Request(url,{cache:'reload',credentials:'same-origin',signal:controller.signal}));
    if(!response.ok||response.type==='opaque'||(response.url&&new URL(response.url).origin!==self.location.origin))throw Error('Invalid public resource');
    await cache.put(url,response);
    if(!(await cache.match(url)))throw Error('Cache write failed');
    done++;
   }catch{failed.push(file)}finally{clearTimeout(timer);announce()}
  }));
 }
 const final=await offlineManifestStatus();
 return {...final,failed:failed.length};
}
self.addEventListener('message',event=>{
 const port=event.ports?.[0],type=event.data?.type;
 if(!port||!['JOLIDAY_OFFLINE_STATUS','JOLIDAY_OFFLINE_DOWNLOAD'].includes(type))return;
 const task=(async()=>{
  try{
   if(type==='JOLIDAY_OFFLINE_STATUS'){port.postMessage({kind:'result',...await offlineManifestStatus()});return}
   offlineListeners.add(port);
   if(!offlineDownloadTask)offlineDownloadTask=downloadOfflineManifest().finally(()=>{offlineDownloadTask=null});
   const result=await offlineDownloadTask;
   port.postMessage({kind:'result',...result});
  }catch{try{port.postMessage({kind:'error',message:'Не удалось проверить или скачать офлайн-пакет.'})}catch{}}
  finally{offlineListeners.delete(port);try{port.close()}catch{}}
 })();
 event.waitUntil(task);
});
