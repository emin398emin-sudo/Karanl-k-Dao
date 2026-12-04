const CACHE_NAME = 'karanlik-dao-final-v5';
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./src/styles.css",
  "./src/modules/01-audio-data.js",
  "./src/modules/02-state-helpers.js",
  "./src/modules/03-story-engine.js",
  "./src/modules/04-cultivation-craft.js",
  "./src/modules/05-ui-render.js",
  "./src/modules/06-lore-geopolitics.js",
  "./src/modules/07-live-ai.js",
  "./src/modules/08-expansions.js",
  "./src/modules/09-combat-social.js",
  "./src/modules/10-events-bootstrap.js",
  "./src/modules/11-map25d-diorama.js",
  "./src/modules/12-showcase-3d.js",
  "./src/modules/13-pwa-mobile.js",
  "./src/modules/14-polish-audio-cloud.js",
  "./src/modules/15-appearance-wardrobe.js",
  "./src/modules/16-npc-3d-wardrobe.js",
  "./assets/images/art_01.jpg",
  "./assets/images/art_02.jpg",
  "./assets/images/art_03.jpg",
  "./assets/images/art_04.jpg",
  "./assets/images/art_05.jpg",
  "./assets/images/art_06.jpg",
  "./assets/images/art_07.jpg",
  "./assets/images/art_08.jpg",
  "./assets/images/art_09.jpg",
  "./assets/images/art_10.jpg",
  "./assets/images/art_11.jpg",
  "./assets/images/art_12.jpg",
  "./assets/images/art_13.jpg",
  "./assets/images/art_14.jpg",
  "./assets/images/art_15.jpg",
  "./assets/images/art_16.jpg",
  "./assets/images/art_17.jpg",
  "./assets/images/art_18.jpg",
  "./assets/images/icon-512.png"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.includes('generativelanguage.googleapis.com')) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req).then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
