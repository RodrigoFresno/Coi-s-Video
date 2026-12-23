const CACHE='monitor-chloe-v240';
const CORE=['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',event=>{event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{
 const req=event.request;const url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{const res=await fetch(req,{cache:'no-store'});if(res&&res.ok)await cache.put(req,res.clone());return res}
  catch(e){const hit=await cache.match(req);if(hit)return hit;
   if(req.mode==='navigate')return (await cache.match('./index.html'))||Response.error();
   return Response.error()}
 })());
});
