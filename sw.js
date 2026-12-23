const CACHE='nutridiario-v74-energy';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg?np','./icon.png?np','./np-180.png','./np-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('nutridiario-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith((async()=>{
  try{
   const navigation=e.request.mode==='navigate';
   const response=await fetch(navigation?new Request(e.request,{cache:'no-cache'}):e.request);
   if(navigation&&response.ok){try{const cache=await caches.open(CACHE);await cache.put('./index.html',response.clone())}catch{}}
   return response;
  }catch{return (await caches.match(e.request))||(e.request.mode==='navigate'?await caches.match('./index.html'):null)||Response.error()}
 })());
});
