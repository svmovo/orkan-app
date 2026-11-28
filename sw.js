const V = 'orkan-2.3.6';
const PRE = ["./","./Cairo-CqyCsvUi.woff2","./exceljs.min-DrUVa5HI.js","./icon-192.png","./icon-512.png","./icon-maskable.png","./index-BHFSlE51.css","./index-DS3rbjjc.js","./index.html","./local-Dmqee48X.js","./manifest.webmanifest","./pages2-Chpu9BKq.js","./pages3-DMeKyvez.js","./sql-wasm-browser-Bu87Kycj.wasm"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(PRE))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match('./index.html'))));
});
