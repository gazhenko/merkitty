// Keeps the whole game on the iPad, so it also plays without internet.
const NAME = 'merkitty-6f235034b1', FILES = ['./', 'fredoka.99d6c78e04.woff2', 'toys.4cc8e0a694.bin', 'game.65f2743f0b.js', 'style.776a4ed996.css', 'manifest.webmanifest', 'icon-64.png', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
// Other games may live at the same address, so only old Merkitty files are thrown away.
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
