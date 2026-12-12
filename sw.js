const CACHE_NAME = "testbank-pwa-refinement-1";
const APP_BASE = new URL("./", self.location.href);
const APP_SHELL = [
  APP_BASE.href,
  new URL("index.html", APP_BASE).href,
  new URL("manifest.json", APP_BASE).href,
  new URL("refinement.css", APP_BASE).href,
  new URL("icon-192.svg", APP_BASE).href,
  new URL("icon-512.svg", APP_BASE).href,
  new URL("icon-192.png", APP_BASE).href,
  new URL("icon-512.png", APP_BASE).href
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(APP_BASE.href)) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(new URL("index.html", APP_BASE).href, copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(new URL("index.html", APP_BASE).href)) || (await caches.match(APP_BASE.href)))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
