const CACHE = "entrenador-v3";
const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./assets/character_360.webp",
  "./assets/court_640.webp",
  "./assets/gym_640.webp",
  "./assets/fund-tiro.webp",
  "./assets/fund-bote.webp",
  "./assets/fund-defensa.webp",
  "./assets/fund-pies.webp",
  "./assets/fund-acond.webp",
  "./assets/fund-pase.webp",
  "./assets/warmup.webp",
  "./assets/cooldown.webp",
  "./assets/coach.webp",
  "./assets/coach-tall.webp",
  "./assets/celebrate.webp",
  "./assets/welcome.webp",
  "./assets/fund-tiro-sq.webp",
  "./assets/fund-bote-sq.webp",
  "./assets/fund-pase-sq.webp",
  "./assets/fund-defensa-sq.webp",
  "./assets/fund-pies-sq.webp",
  "./assets/fund-acond-sq.webp",
  "./assets/warmup-sq.webp",
  "./assets/cooldown-sq.webp",
  "./assets/coach-sq.webp"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((hit) => {
      const net = fetch(e.request).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
