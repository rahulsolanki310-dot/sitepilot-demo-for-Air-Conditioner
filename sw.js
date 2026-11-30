const C='sitepilot-v1';const F=['./','index.html','vendor/jspdf.umd.min.js','manifest.webmanifest','icon.svg','sample-room.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
