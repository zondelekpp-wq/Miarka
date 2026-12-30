const P='miarka-',V=P+'v1',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const h=new URL(r.url).hostname;if(h!==location.hostname&&!/^fonts\.(googleapis|gstatic)\.com$/.test(h))return;
e.respondWith(fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,y)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('./'):Response.error()))))});
