// @ts-nocheck
/* ==========================================================================
   GuóyǔGo — Service Worker Instan & Offline-Ready (Stale-While-Revalidate)
   Timpa seluruh isi file sw.js di GitHub dengan kode ini.
   Saat menambah file materi baru nanti (mis. materi-unit-4-5.js),
   tambahkan namanya di CORE_ASSETS lalu naikkan angka CACHE_NAME (v5, dst.).
   ========================================================================== */

const CACHE_NAME = "guoyugo-pwa-v6";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.png",
  "./styles.css",
  "./app.js",
  "./bopomofo-data.js",
  "./bopomofo-write.js",
  "./materi-unit-1-3.js", 
   "./materi-unit-4-6.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(event.request, copy))
              .catch(() => {});
          }
          return response;
        })
        .catch(() => {
          if (cached) return cached;
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }
          return new Response("", { status: 503, statusText: "Offline" });
        });

      if (cached) {
        event.waitUntil(networkFetch.catch(() => {}));
        return cached;
      }
      return networkFetch;
    })
  );
});
