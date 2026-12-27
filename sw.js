const C='c3-v1',F=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
/* prima la copia salvata, poi aggiorna se c'è rete */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||net));
e.waitUntil(net.catch(()=>{}))});
