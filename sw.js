const CACHE_VERSION = 'plant-care-v28';
const CORE_SHELL = [
  './',
  'en-index.html',
  'it-index.html',
  'encyclopedia.html',
  'care-en.html',
  'care-it.html',
  'garden.html',
  'en-garden.html',
  'it-garden.html',
  'tools.html',
  'en-tools.html',
  'it-tools.html',
  'pet-safety.html',
  'en-pet-safety.html',
  'it-pet-safety.html',
  'window-light.html',
  'en-window-light.html',
  'it-window-light.html',
  'grow-light.html',
  'en-grow-light.html',
  'it-grow-light.html',
  'humidity.html',
  'en-humidity.html',
  'it-humidity.html',
  'propagate.html',
  'en-propagate.html',
  'it-propagate.html',
  'repot-check.html',
  'en-repot-check.html',
  'it-repot-check.html',
  'feed-calc.html',
  'en-feed-calc.html',
  'it-feed-calc.html',
  'vacation.html',
  'en-vacation.html',
  'it-vacation.html',
  'pests.html',
  'en-pests.html',
  'it-pests.html',
  'rooms.html',
  'en-rooms.html',
  'it-rooms.html',
  'acclimate.html',
  'en-acclimate.html',
  'it-acclimate.html',
  'diagnose.html',
  'en-diagnose.html',
  'it-diagnose.html',
  'calendar.html',
  'en-calendar.html',
  'it-calendar.html',
  'soil-mix.html',
  'en-soil-mix.html',
  'it-soil-mix.html',
  'watering-calc.html',
  'en-watering-calc.html',
  'it-watering-calc.html',
  'compare.html',
  'en-compare.html',
  'it-compare.html',
  'quiz.html',
  'en-quiz.html',
  'it-quiz.html',
  'manifest.webmanifest',
  'assets/sprig.svg',
  'css/style.css',
  'css/folio.css',
  'css/editions.css',
  'css/triage.css',
  'js/garden-store.js',
  'js/garden-quick.js',
  'js/calculators.js',
  'js/pet-safety.js',
  'js/window-light.js',
  'js/grow-light.js',
  'js/humidity.js',
  'js/propagate.js',
  'js/repot-check.js',
  'js/feed-calc.js',
  'js/vacation.js',
  'js/pests.js',
  'js/rooms.js',
  'js/acclimate.js',
  'js/tools-embed.js',
  'js/share-card.js',
  'js/diagnose.js',
  'js/calendar-guide.js',
  'js/soil-mix.js',
  'js/watering-calc.js',
  'js/compare.js',
  'js/quiz.js',
  'js/garden.json',
  'js/search-index.json',
  'js/search-index-en.json',
  'js/search-index-it.json',
  'js/edition-search.js',
  'js/list-filter.js',
  'css/visual-check.css',
  'css/finder.css',
  'css/recovery.css',
  'css/garden-3d.css',
  'css/garden-sim.css',
  'js/finder.js',
  'js/recovery.js',
  'js/garden-3d.js',
  'js/garden-sim.js',
  'js/reader.js',
  'js/care-check.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE_SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('plant-care-') && key !== CACHE_VERSION)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.searchParams.has('release')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request, { ignoreSearch: true });
          if (cached) return cached;
          const path = url.pathname.toLowerCase();
          if (path.includes('/en-') || path.endsWith('/care-en.html')) {
            return (await caches.match('en-index.html')) || caches.match('./');
          }
          if (path.includes('/it-') || path.endsWith('/care-it.html')) {
            return (await caches.match('it-index.html')) || caches.match('./');
          }
          return caches.match('./');
        })
    );
    return;
  }

  if (/^\/?(?:css|js|assets)\/|manifest\.webmanifest$/.test(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_VERSION).then(async (cache) => {
        const cached = await cache.match(request);
        const update = fetch(request)
          .then((response) => {
            if (response && response.ok && response.type === 'basic') {
              cache.put(request, response.clone()).catch(() => {});
            }
            return response;
          })
          .catch(() => cached);
        return cached || update;
      })
    );
  }
});
