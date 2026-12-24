/* Online Academy — PWA Service Worker */
const CACHE_NAME = "online-academy-pwa-v1";
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/about.html",
  "/programs.html",
  "/english.html",
  "/conversation.html",
  "/translation.html",
  "/kids-english.html",
  "/icdl.html",
  "/ai.html",
  "/news.html",
  "/register.html",
  "/verify.html",
  "/contact.html",
  "/css/style.css",
  "/js/config.js",
  "/js/main.js",
  "/manifest.json",
  "/images/logo.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Never cache external APIs (Apps Script, Google Forms, WhatsApp)
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML & JS/CSS so updates appear immediately, fallback to cache offline
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match("/index.html")))
  );
});
