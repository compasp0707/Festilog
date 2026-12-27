const V='fk-1',A=['./','manifest.webmanifest','icoon-180.png','icoon-512.png','chakra-latin.woff2','chakra-ext.woff2','figtree-latin.woff2','figtree-ext.woff2'];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('fk-')&&k!==V).map(k=>caches.delete(k)))).then(()=>clients.claim())));
/* pagina: eerst het net (max. 3 s), anders de bewaarde versie; de rest uit de bewaarde bestanden */
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')e.respondWith((async()=>{const c=await caches.open(V);try{const x=await fetch(r,{signal:AbortSignal.timeout(3000)});if(x.ok){await c.put('./',x.clone());return x}throw 0}catch(_){return await c.match('./')||fetch(r)}})());
 else e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
