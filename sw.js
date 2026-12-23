// الصفحة نفسها تعمل بلا إنترنت، ولا تُحفظ هنا أي بيانات من الجدول
const C = 'mytree-1', FILES = ['./', 'manifest.webmanifest', 'icon-192.png'];
addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); skipWaiting(); });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x.startsWith('mytree')).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
