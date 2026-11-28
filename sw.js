const V = 'orkan-2.3.7';
const PRE = ["./","./Cairo-CqyCsvUi.woff2","./exceljs.min-D-NQuHaw.js","./icon-192.png","./icon-512.png","./icon-maskable.png","./index-DCCWKMga.js","./index-QZKGyyjn.css","./index.html","./local-DNPbfLxm.js","./manifest.webmanifest","./pages2-tvB1QXJw.js","./pages3-DDJoWQh_.js","./sql-wasm-browser-Bu87Kycj.wasm"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(PRE))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match('./index.html'))));
});
