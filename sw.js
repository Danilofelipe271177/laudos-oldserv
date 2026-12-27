/* Laudos OLDSERV — service worker
   Estratégia: rede primeiro (atualização chega rápido), cache como reserva offline.
   Ao publicar uma versão nova, aumente CACHE_VERSION. */
const CACHE_VERSION = "laudos-oldserv-v3";
const CORE = [
  "./", "./index.html", "./manifest.webmanifest", "./icon.svg",
  "./vendor/dexie.min.js", "./vendor/signature_pad.umd.min.js"
];
/* pdfmake + fontes são grandes e carregam sob demanda na primeira geração
   de PDF; entram no cache em segundo plano para o PDF também sair offline. */
const OPTIONAL = ["./vendor/pdfmake.min.js", "./vendor/vfs_fonts.js"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE).then(() =>
        Promise.allSettled(OPTIONAL.map((url) => cache.add(url)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then(
          (hit) => hit || (req.mode === "navigate" ? caches.match("./index.html") : Response.error())
        )
      )
  );
});
