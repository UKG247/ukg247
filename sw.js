const CACHE = 'ukg247-v1';
const ASSETS = ['/', '/styles.css', '/script.js', '/assets/favicon.svg', '/assets/og-image.svg', '/assets/garage-bg.svg', '/assets/tunnel.svg'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))));
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.hostname.includes('yesstreaming.net')) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
