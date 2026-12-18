/* =====================================================
   Permite instalar la página como app y verla sin internet.

   Siempre intenta traer la versión más nueva de internet (así los
   precios nunca quedan viejos). Solo si no hay conexión usa la copia
   guardada. Si cambias este archivo, sube el número de VERSION.
===================================================== */

const VERSION = "v1";
const CACHE = "streaming-premium-" + VERSION;

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) =>
        c.addAll(["./", "index.html", "style.css", "precios.js", "catalogo.js", "partes.js", "script.js", "pedido.js"])
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // Solo archivos de esta misma página (no WhatsApp, ni íconos externos)
  if (e.request.method !== "GET" || url.origin !== location.origin) return;

  e.respondWith(
    fetch(e.request)
      .then((respuesta) => {
        if (respuesta.ok) {
          const copia = respuesta.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copia));
        }
        return respuesta;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
