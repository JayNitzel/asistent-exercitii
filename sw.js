/* Service worker: aplicația funcționează și fără internet după prima deschidere. */
const CACHE = 'asistent-ex-v25';
const AUDIO = 'asistent-audio'; // clipurile audio (nume cu hash) nu se șterg la fiecare versiune nouă
const CORE = [
  './', 'index.html', 'style.css', 'manifest.webmanifest',
  'js/figure.js', 'js/voice.js', 'js/app.js', 'data/faza1.js', 'data/faza2.js', 'data/faza3.js', 'data/cervical.js', 'data/baston.js',
  'data/cervicala.js', 'data/lombara.js', 'data/toracala.js', 'data/spondilita-cervical.js', 'data/spondilita-lombar.js',
  'data/spondilita-dorsal.js', 'data/spondilita-respirator.js', 'data/genunchi-scurt.js', 'data/genunchi-ortoped-a.js', 'data/genunchi-ortoped-b.js', 'data/genunchi-ortoped-c.js', 'data/genunchi-reuma.js', 'audio/manifest.js',
  'icons/icon-192.png', 'icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== AUDIO).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// rețea întâi (ca să primești actualizările), cache ca rezervă offline
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    // revalidare la fiecare cerere (fără memoria cache a browserului, care ține fișierele ~10 minute pe GitHub Pages); clipurile audio folosesc cache-ul normal
    fetch(/\.mp3$/.test(new URL(req.url).pathname) ? req : new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }))
      .then((res) => {
        if (res.status === 200) { const copy = res.clone(); caches.open(/\.mp3$/.test(new URL(req.url).pathname) ? AUDIO : CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match('index.html')))
  );
});
