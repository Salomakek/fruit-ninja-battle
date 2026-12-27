// Avval internetdan oladi (yangilanish darhol ko'rinadi), internet bo'lmasa keshdan.
const CACHE='km3d-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  e.respondWith(
    fetch(req,{cache:'no-cache'}).then(res=>{
      if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(req,copy)))}
      return res;
    }).catch(()=>caches.match(req).then(r=>r||Response.error()))
  );
});
