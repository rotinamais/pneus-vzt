const C='pneus-vzt-6',SH=['./','manifest.json','icon-192.png','icon-512.png','apple.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SH.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pneus-vzt-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.pathname.endsWith('versao.json'))return;
if(q.mode==='navigate'){e.respondWith(Promise.race([fetch(u.href.split('#')[0],{cache:'no-store'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('./',k))}return r}),new Promise((_,n)=>setTimeout(n,4000))]).catch(()=>caches.match('./')));return}
if(u.origin===location.origin||/fonts\.g(oogleapis|static)\.com$/.test(u.host))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r})))});
