// World Mythology Mindmap Cards Offline Service Worker (PWA)
const CACHE_NAME = "mythology-cards-pwa-v20261223-5-pwa-mob";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./stories.html",
  "./myth.html",
  "./motifs.html",
  "./epics.html",
  "./reference.html",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./styles.css",
  "./visuals.css",
  "./site_ux.css",
  "./home.css",
  "./stories.css",
  "./visuals.js",
  "./app.js",
  "./site_ux.js",
  "./home.js",
  "./stories.js",
  "./data/stories_grk.js",
  "./data/stories_nor.js",
  "./data/stories_egy.js",
  "./data/stories_cel.js",
  "./data/stories_mes.js",
  "./data/myth_grk.js",
  "./data/myth_nor.js",
  "./data/myth_cel.js",
  "./data/myth_egy.js",
  "./data/myth_mes.js",
  "./data/myth_cards.js",
  "./data/myth_motifs.js",
  "./data/epic_scenes.js",
  "./data/genealogy_graphs.js",
  "./data/reference_db.js",
  "./data/visuals_overlay.js",
  "./data/lore_overlay.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML pages so fresh updates show immediately (fallback to cache when offline)
  if (req.mode === "navigate" || url.pathname.endsWith(".html")) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          const cacheKey = new Request(url.origin + url.pathname);
          caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
