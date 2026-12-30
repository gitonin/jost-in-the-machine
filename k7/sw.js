// Les gros fichiers restent sur le telephone ; le reste est pris sur le reseau d'abord, et garde en secours.
const C='tonin-k7-3',LOURD=/tonin\.(bin|json)|voix\.js|fonts\.g(static|oogleapis)|icone-/;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tonin-k7-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith('https:'))return;
  e.respondWith((async()=>{const c=await caches.open(C);if(LOURD.test(r.url)){const m=await c.match(r);if(m)return m}
    try{const x=await fetch(r);if(x.ok||x.type==='opaque')e.waitUntil(c.put(r,x.clone()).catch(()=>{}));return x}catch(err){const m=await c.match(r,{ignoreSearch:r.mode==='navigate'});if(m)return m;throw err}})())});
