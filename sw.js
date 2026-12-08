const CACHE = 'egypt-30aad2074b';
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.svg", "maps/abu-simbel.jpg", "maps/abydos.jpg", "maps/aswan-area.jpg", "maps/cairo-area.jpg", "maps/cairo-order.jpg", "maps/cruise-area.jpg", "maps/dahshur.jpg", "maps/dendera.jpg", "maps/east-bank.jpg", "maps/edfu.jpg", "maps/egyptian-museum.jpg", "maps/elephantine.jpg", "maps/esna.jpg", "maps/gem.jpg", "maps/giza.jpg", "maps/kom-ombo.jpg", "maps/loc-abu-simbel.jpg", "maps/loc-abydos.jpg", "maps/loc-aswan-area.jpg", "maps/loc-cairo-area.jpg", "maps/loc-cruise.jpg", "maps/loc-dahshur.jpg", "maps/loc-dendera.jpg", "maps/loc-east-bank.jpg", "maps/loc-edfu.jpg", "maps/loc-egyptian-museum.jpg", "maps/loc-elephantine.jpg", "maps/loc-esna.jpg", "maps/loc-gem.jpg", "maps/loc-giza.jpg", "maps/loc-kom-ombo.jpg", "maps/loc-luxor-area.jpg", "maps/loc-nubian-museum.jpg", "maps/loc-philae.jpg", "maps/loc-saqqara.jpg", "maps/loc-unfinished-obelisk.jpg", "maps/loc-west-bank.jpg", "maps/luxor-area.jpg", "maps/nubian-museum.jpg", "maps/philae.jpg", "maps/plan-abu-simbel.jpg", "maps/plan-abydos.jpg", "maps/plan-bent-pyramid.jpg", "maps/plan-dendera.jpg", "maps/plan-edfu.jpg", "maps/plan-egyptian-museum.jpg", "maps/plan-elephantine.jpg", "maps/plan-esna.jpg", "maps/plan-gem.jpg", "maps/plan-giza.jpg", "maps/plan-hatshepsut.jpg", "maps/plan-karnak.jpg", "maps/plan-kom-ombo.jpg", "maps/plan-luxor-temple.jpg", "maps/plan-medinet-habu.jpg", "maps/plan-memnon.jpg", "maps/plan-nubian-museum.jpg", "maps/plan-philae.jpg", "maps/plan-red-pyramid.jpg", "maps/plan-saqqara.jpg", "maps/plan-unfinished-obelisk.jpg", "maps/plan-vok.jpg", "maps/route.jpg", "maps/saqqara.jpg", "maps/unfinished-obelisk.jpg", "maps/west-bank.jpg"];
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
