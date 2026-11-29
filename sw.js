// Deck Pull service worker: offline app shell + cached Scryfall data and images.
const VERSION = 'v1';
const SHELL = `deckpull-shell-${VERSION}`;
const DATA = 'deckpull-scryfall-data';
const IMAGES = 'deckpull-scryfall-images';
const FONTS = 'deckpull-fonts';
const SHELL_FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon.png'];
const MAX_IMAGES = 400;
const MAX_DATA = 60;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keep = [SHELL, DATA, IMAGES, FONTS];
    for (const k of await caches.keys()) if (!keep.includes(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function trim(cacheName, max){
  const c = await caches.open(cacheName); const keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

// Card lookups are POSTs, which the Cache API can't store directly, so key them by their body.
async function scryfallData(req){
  const body = req.method === 'POST' ? await req.clone().text() : '';
  let key = req.url;
  if (body){
    const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(body));
    key += (key.includes('?') ? '&' : '?') + 'body=' + [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  try {
    const res = await fetch(req);
    if (res.ok){ try { const c = await caches.open(DATA); await c.put(key, res.clone()); trim(DATA, MAX_DATA); } catch (e) {} }
    return res;
  } catch (err){
    const hit = await caches.match(key, {cacheName: DATA});
    if (hit) return hit;
    throw err;
  }
}

async function cacheFirst(req, cacheName, max){
  const hit = await caches.match(req, {cacheName});
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque'){ try { const c = await caches.open(cacheName); await c.put(req, res.clone()); if (max) trim(cacheName, max); } catch (e) {} }
  return res;
}

async function shell(req){
  // network first for the page so updates arrive, cache when offline
  try {
    const res = await fetch(req);
    if (res.ok){ const c = await caches.open(SHELL); c.put(req, res.clone()); }
    return res;
  } catch (err){
    return (await caches.match(req, {cacheName: SHELL})) || (await caches.match('index.html', {cacheName: SHELL})) || Response.error();
  }
}

self.addEventListener('fetch', e => {
  const req = e.request; const url = new URL(req.url);
  if (url.hostname === 'api.scryfall.com') return e.respondWith(scryfallData(req));
  if (req.method !== 'GET') return;
  if (url.hostname === 'cards.scryfall.io' || url.hostname === 'svgs.scryfall.io') return e.respondWith(cacheFirst(req, IMAGES, MAX_IMAGES));
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') return e.respondWith(cacheFirst(req, FONTS, 30));
  if (url.origin === self.location.origin) return e.respondWith(req.mode === 'navigate' ? shell(req) : cacheFirst(req, SHELL));
});
