const V = 'orkan-2.3.2';
const PRE = ["./","./Cairo-gF84A2Tc.ttf","./exceljs.min-BVwpeq0x.js","./icon-192.png","./icon-512.png","./icon-maskable.png","./index-CxjTSW9z.js","./index-D22shozP.css","./index.html","./local-DpwGEXjY.js","./manifest.webmanifest","./sql-wasm-browser-Bu87Kycj.wasm"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(PRE))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match('./index.html'))));
});
