// Keeps the whole game on the iPad, so it also plays without internet.
const NAME = 'merkitty-a032a4aa77', FILES = ['./', 'fredoka.99d6c78e04.woff2', 'toys.0c48225fe4.bin', 'worlds.b526d73cce.jpg', 'piano.cc476e2759.mp3', 'effects.df294556d1.wav', 'game.6647967f51.js', 'style.87f7049a86.css', 'manifest.webmanifest', 'icon-64.png', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
// Other games may live at the same address, so only old files of this game are thrown away.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(all => Promise.all(all.filter(k => k.startsWith('merkitty-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const {request} = e, url = new URL(request.url); if (request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    // The newest page if the internet answers quickly, otherwise the saved one.
    const saved = () => caches.match('./', {ignoreSearch: true}), fresh = fetch(request).then(r => r.ok ? r : Promise.reject(r)); fresh.catch(() => {});
    e.respondWith(Promise.race([fresh, new Promise((_, no) => setTimeout(no, 2500))]).catch(async () => await saved() || fresh)); return;
  }
  e.respondWith(caches.match(request, {ignoreSearch: true}).then(hit => hit || fetch(request)));
});
