self.addEventListener('install', (e) => {
    self.skipWaiting();
});

self.addEventListener('activate', (e) => {
    e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
    // Basic pass-through with fallback error handling for PWA installability
    e.respondWith(
        fetch(e.request).catch((err) => {
            return new Response('Network error', { status: 503, statusText: 'Service Unavailable' });
        })
    );
});

