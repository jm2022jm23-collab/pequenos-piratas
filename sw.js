// Guarda el juego para jugar sin conexión. Sube el número de VERSION al publicar cambios.
const VERSION = 'pequenos-v1-2';
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';
const LOCAL_THREE = 'vendor/three.min.js';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(CORE);
    for (const u of [LOCAL_THREE, THREE_URL]) {
      try { const r = await fetch(u); if (r.ok || r.type === 'opaque') await c.put(u, r); } catch (_) {}
    }
    self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const hit = await c.match(e.request, { ignoreSearch: true });
    // Con internet se busca la versión nueva; sin internet se usa la guardada
    try {
      const r = await fetch(e.request);
      if (r && (r.ok || r.type === 'opaque') && (new URL(e.request.url).origin === location.origin || e.request.url === THREE_URL)) c.put(e.request, r.clone());
      return r;
    } catch (_) {
      if (hit) return hit;
      if (e.request.mode === 'navigate') return (await c.match('index.html')) || Response.error();
      return Response.error();
    }
  })());
});
