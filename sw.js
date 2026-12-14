// Offline support. Gurbani text never changes: cache first. Everything else: network first, cache as fallback.
const C='sehaj-v3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon.svg','icon-192.png','icon-512.png','icon-180.png','data/sarvan.json'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;   // audio streams straight from SikhNet
  const put=res=>{if(res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}return res};
  if(/\/data\/\d{3}\.json$/.test(u.pathname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(put)));
  else e.respondWith(fetch(e.request).then(put).catch(()=>caches.match(e.request)));
});
