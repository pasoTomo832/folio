const cacheName = "folio-shell-pwa-v3";
const paths = ["./","./index.html","./manifest.webmanifest","./style.css","./icon.svg","./icon-192.png","./icon-512.png","./app.mjs","./offline.mjs","./edition.mjs","./fallback.mjs","./papers.mjs","./model.mjs","./discovery.mjs","./notebook.mjs","./data/edition.json"];
const urls = paths.map(path => new URL(path,self.registration.scope).href);
const indexUrl = new URL("./index.html",self.registration.scope).href;

self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    for(const url of urls){
      const response=await fetch(new Request(url,{cache:"reload",credentials:"same-origin"}));
      if(!response.ok || response.redirected)throw Error("Shell unavailable");
      await cache.put(url,response);
    }
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()){
      if(key.startsWith("folio-shell-") && key!==cacheName)await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const reqUrl = new URL(event.request.url);
  const normalizedUrl = reqUrl.origin + reqUrl.pathname;
  const isNav = event.request.mode==="navigate" && reqUrl.href.startsWith(self.registration.scope);
  const matchUrl = urls.includes(event.request.url) ? event.request.url : urls.includes(normalizedUrl) ? normalizedUrl : (isNav ? indexUrl : "");
  if(!matchUrl)return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    try{
      const response=await fetch(event.request,{cache:"no-cache"});
      if(response.ok && !response.redirected)await cache.put(matchUrl,response.clone());
      return response;
    }catch{
      const cached=await cache.match(matchUrl);
      if(cached)return cached;
      throw Error("Offline and uncached");
    }
  })());
});
