const C='score-fb0155f5',F=['./','vexflow.js','qrcode.js','jsqr.js','pdf.min.js','pdf.worker.min.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('score-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* 화면은 새 버전을 먼저 찾고, 느리거나 인터넷이 없으면 저장해 둔 것을 연다 */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith((async()=>{const c=await caches.open(C);if(e.request.mode!='navigate')return await c.match(e.request)||fetch(e.request);const old=await c.match('./');try{const r=await fetch('./',{cache:'no-cache',signal:AbortSignal.timeout(old?2500:20000)});if(r.ok){c.put('./',r.clone());return r}return old||r}catch(x){return old||Response.error()}})())});
