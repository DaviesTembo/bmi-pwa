const CACHE = "bmi-cache-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./bmi.js",
  "./manifest.json",
  "./sw.js",
  "./assets/bootstrap/css/bootstrap.min.css",
  "./assets/bootstrap/css/bootstrap-icons.css",
  "./assets/bootstrap/js/bootstrap.bundle.min.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ));
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
