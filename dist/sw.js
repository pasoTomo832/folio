const cacheName = "folio-shell-pwa-v10";
const paths = ["./","./index.html","./manifest.webmanifest","./style.css","./icon.svg","./icon-192.png","./icon-512.png","./app.mjs","./offline.mjs","./edition.mjs","./features.mjs","./sync.mjs","./papers.mjs","./model.mjs","./discovery.mjs","./notebook.mjs","./fallback.mjs","./data/edition.json","./data/archive/index.json"];
const urls = paths.map(path => new URL(path, self.registration.scope).href);
const indexUrl = new URL("./index.html", self.registration.scope).href;
const editionUrl = new URL("./data/edition.json", self.registration.scope).href;
const archiveIndexUrl = new URL("./data/archive/index.json", self.registration.scope).href;
const archivePrefixUrl = new URL("./data/archive/", self.registration.scope).href;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await Promise.all(urls.map(async url => {
      const response = await fetch(new Request(url, { cache: "reload", credentials: "same-origin" }));
      if (!response.ok || response.redirected) throw Error("Shell unavailable: " + url);
      await cache.put(url, response);
    }));
  })());
});

self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("folio-shell-") && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  const normalizedUrl = reqUrl.origin + reqUrl.pathname;
  const isNav = event.request.mode === "navigate" && reqUrl.href.startsWith(self.registration.scope);
  const isArchiveFile = normalizedUrl.startsWith(archivePrefixUrl) && normalizedUrl.endsWith(".json");
  const matchUrl = urls.includes(event.request.url) ? event.request.url : urls.includes(normalizedUrl) ? normalizedUrl : (isArchiveFile ? normalizedUrl : (isNav ? indexUrl : ""));
  if (!matchUrl) return;

  // Network-first with fast timeout for fresh daily edition & archive index; SWR for instant shell boot
  if (matchUrl === editionUrl || matchUrl === archiveIndexUrl) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      try {
        const response = await fetch(event.request, { cache: "no-cache", signal: AbortSignal.timeout(2500) });
        if (!response.ok || response.redirected) throw Error("Bad edition response");
        await cache.put(matchUrl, response.clone());
        return response;
      } catch {
        const cached = await cache.match(matchUrl);
        if (cached) return cached;
        throw Error("Offline and uncached");
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(matchUrl);
    const updated = fetch(new Request(matchUrl, { cache: "no-cache", credentials: "same-origin" })).then(async response => {
      if (response.ok && !response.redirected) await cache.put(matchUrl, response.clone());
      return response;
    });
    if (cached) {
      event.waitUntil(updated.catch(() => {}));
      return cached;
    }
    return updated;
  })());
});
