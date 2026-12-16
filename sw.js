var CACHE="jimchat-v60";
self.addEventListener('install', e=>{self.skipWaiting();});
self.addEventListener('activate', e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>{if(k!==CACHE) return caches.delete(k);}))).then(()=>self.clients.claim()));});
self.addEventListener('fetch', e=>{e.respondWith(fetch(e.request).then(res=>{var copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request, copy));return res;}).catch(()=>caches.match(e.request)));});
self.addEventListener('message', e=>{if(e.data==='skipWaiting') self.skipWaiting();});
