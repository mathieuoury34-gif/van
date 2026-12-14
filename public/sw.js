// Cache hors ligne : réseau d'abord pour les pages, cache d'abord pour les fichiers versionnés.
const CACHE = 'van-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const page = r.mode === 'navigate';
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (!page) {
      const enCache = await cache.match(r);
      if (enCache) return enCache;
    }
    try {
      const rep = await fetch(r);
      if (rep.ok) cache.put(r, rep.clone());
      return rep;
    } catch {
      return (await cache.match(r)) ?? (await cache.match('./')) ?? Response.error();
    }
  })());
});
