const C='score-8c680478',F=['./','vexflow.js','pdf.min.js','pdf.worker.min.js','book.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('score-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith((async()=>{const c=await caches.open(C),k=e.request.mode=='navigate'?'./':e.request,h=await c.match(k);return h||fetch(e.request)})())});
