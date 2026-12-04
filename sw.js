// GitHub Pages projects share an origin; keep this site's caches within its scope.
const PREFIX='noel:'+self.registration.scope+':';
const CACHE=PREFIX+'1.12.0-web.2';
const SHELL=['./','./index.html','./app.js?v=1.12.0','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./merry.mp3','./newyear.mp3','./tannenbaum.mp3'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
  // Large pinned camera assets should not wait for a mobile network when cached.
  if(/\/(hand_landmarker\.task|vision_wasm_nosimd_internal\.(js|wasm))$/.test(url.pathname)){
    event.respondWith(caches.open(CACHE).then(async cache=>{
      const cached=await cache.match(event.request);if(cached)return cached;
      const response=await fetch(event.request);
      if(response.ok)event.waitUntil(cache.put(event.request,response.clone()).catch(()=>{}));
      return response;
    }));return;
  }
  // Network first keeps published updates fresh; offline requests use only
  // previously cached responses. Camera models are cached on first explicit use.
  const shell=event.request.mode==='navigate'||/\/(app\.js|index\.html)$/.test(url.pathname);
  event.respondWith(fetch(event.request,shell?{cache:'no-cache'}:undefined).then(response=>{
    if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(event.request,copy)));}
    return response;
  }).catch(async()=>{
    const cache=await caches.open(CACHE);
    const cached=await cache.match(event.request);
    if(cached)return cached;
    if(event.request.mode==='navigate')return (await cache.match('./index.html'))||Response.error();
    return Response.error();
  }));
});
