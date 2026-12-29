const CACHE_NAME="minex-global-learning-v3";
const CORE=[
 "./","./index.html","./styles.css","./app.js","./manifest.webmanifest",
 "./assets/minex-share-card.png",
 "./downloads/minex-bitcoin-beginners-guide.pdf",
 "./downloads/minex-wallet-safety-checklist.pdf",
 "./downloads/minex-blockchain-glossary.pdf",
 "./teacher-resources/minex-facilitator-guide.pdf",
 "./teacher-resources/minex-three-session-plan.pdf",
 "./teacher-resources/minex-learner-workbook.pdf"
];
self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  // Cache each same-origin asset independently. A single unavailable PDF
  // must not stop the service worker from installing for the rest of MineX.
  await Promise.allSettled(CORE.map(path=>cache.add(path)));
  await self.skipWaiting();
 })());
});
self.addEventListener("activate",event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET"||new URL(request.url).origin!==self.location.origin)return;
 event.respondWith(caches.match(request).then(cached=>{
  if(cached)return cached;
  return fetch(request).then(response=>{
   if(response&&response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}
   return response;
  }).catch(()=>request.mode==="navigate"?caches.match("./index.html"):Response.error());
 }));
});
