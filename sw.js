const CACHE = 'egypt-2a3f35d123';
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.svg", "maps/abu-simbel.jpg", "maps/abydos.jpg", "maps/aswan-area.jpg", "maps/cairo-area.jpg", "maps/dahshur.jpg", "maps/dendera.jpg", "maps/east-bank.jpg", "maps/edfu.jpg", "maps/egyptian-museum.jpg", "maps/elephantine.jpg", "maps/esna.jpg", "maps/gem.jpg", "maps/giza.jpg", "maps/kom-ombo.jpg", "maps/luxor-area.jpg", "maps/nubian-museum.jpg", "maps/philae.jpg", "maps/route.jpg", "maps/saqqara.jpg", "maps/unfinished-obelisk.jpg", "maps/west-bank.jpg"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // network first for the page so updates show up; cache first for maps
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('index.html', c)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
