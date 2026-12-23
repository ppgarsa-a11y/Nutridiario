const CACHE='nutridiario-v82-training';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg?np','./icon.png?np','./np-180.png','./np-512.png','./food75.js','./connect80.js','./style80.css','./food-thumbs.jpg','./community81.js','./community81.css','./training82.js','./training82.css'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('nutridiario-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith((async()=>{
  const catalog=/\/foods-(foundation|sr|fndds|cofid|cnf|es)\.json$/.test(new URL(e.request.url).pathname);
  if(catalog){
   const cache=await caches.open(CACHE),saved=await cache.match(e.request);
   if(saved)return saved;
   try{const r=await fetch(e.request);if(r.ok)try{await cache.put(e.request,r.clone())}catch{}return r}catch{return Response.error()}
  }
  try{
   const navigation=e.request.mode==='navigate';
   const response=await fetch(navigation?new Request(e.request,{cache:'no-cache'}):e.request);
   if(navigation&&response.ok){try{const cache=await caches.open(CACHE);await cache.put('./index.html',response.clone())}catch{}}
   return response;
  }catch{return (await caches.match(e.request))||(e.request.mode==='navigate'?await caches.match('./index.html'):null)||Response.error()}
 })());
});
