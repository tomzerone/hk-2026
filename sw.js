/* Service worker : le carnet reste lisible sans réseau (le contenu reste chiffré dans le cache). */
const VERSION = 'cf20bb7f9e';
const SHELL = 'hk26-shell-' + VERSION;
const TILES = 'hk26-tiles';
const ASSETS = ["./","app.css?v=cf20bb7f9e","app.js?v=cf20bb7f9e","art.js?v=cf20bb7f9e","data.enc.json","fonts/sofia-sans-extra-condensed-latin-700-normal.woff2","fonts/sofia-sans-extra-condensed-latin-800-normal.woff2","fonts/sofia-sans-extra-condensed-latin-ext-700-normal.woff2","fonts/sofia-sans-extra-condensed-latin-ext-800-normal.woff2","fonts/sofia-sans-latin-400-normal.woff2","fonts/sofia-sans-latin-600-normal.woff2","fonts/sofia-sans-latin-700-normal.woff2","fonts/sofia-sans-latin-ext-400-normal.woff2","fonts/sofia-sans-latin-ext-600-normal.woff2","fonts/sofia-sans-latin-ext-700-normal.woff2","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","manifest.webmanifest","vendor/leaflet/images/layers-2x.png","vendor/leaflet/images/layers.png","vendor/leaflet/images/marker-icon-2x.png","vendor/leaflet/images/marker-icon.png","vendor/leaflet/images/marker-shadow.png","vendor/leaflet/leaflet.css?v=cf20bb7f9e","vendor/leaflet/leaflet.js?v=cf20bb7f9e"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('hk26-shell-') && k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
async function trimTiles(max){
  const c = await caches.open(TILES); const keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('basemaps.cartocdn.com')) {
    e.respondWith(caches.open(TILES).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      try { const res = await fetch(req); if (res.ok || res.type === 'opaque') { c.put(req, res.clone()); trimTiles(1500); } return res; }
      catch (err) { return new Response('', {status: 504}); }
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('data.enc.json') || req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(SHELL).then(c => c.put(req.mode === 'navigate' ? './' : req, copy)); return res; })
      .catch(() => caches.match(req.mode === 'navigate' ? './' : req, {ignoreSearch: true})));
    return;
  }
  e.respondWith(caches.match(req, {ignoreSearch: false}).then(hit => hit || fetch(req)));
});
