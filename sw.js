/* Paskutinė atidaryta užšifruota kopija lieka telefone, todėl programėlė atsidaro ir be interneto. */
const N = "sv-" + self.registration.scope;
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(N).then(c => c.addAll(["./", "manifest.json", "icon-192.png"])).catch(() => {})); });
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  const u = e.request.url.split(/[?#]/)[0];
  if (e.request.method !== "GET" || !u.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(N), net = fetch(u, {cache: "no-cache"}).then(r => { if (r.ok) c.put(u, r.clone()); return r; });
    const old = await c.match(u);
    if (!old) return net;
    return Promise.race([net.catch(() => old), new Promise(r => setTimeout(() => r(old), 4000))]);
  })());
});
