const CACHE='district-pwa-v2';
const FILES=['./','./DISTRICT_Presentacion_Empresarial.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./assets/fachada-district.jpg','./assets/interior-principal.jpg','./assets/interior-caja.jpg','./assets/plano-distribucion.svg','./assets/fachada-esquema.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res}).catch(()=>caches.match('./DISTRICT_Presentacion_Empresarial.html'))))});
