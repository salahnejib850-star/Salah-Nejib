const C='hinayati-v3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(['./','index.html','manifest.json','icon-192.png','icon-512.png'].map(f=>c.add(new Request(f,{cache:'reload'}))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// cache first, refresh in the background: no waiting on a weak connection
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||u.searchParams.has('check'))return;const key=q.mode=='navigate'?'index.html':q;
const net=fetch(q).then(async r=>{if(r.ok&&!r.redirected)await(await caches.open(C)).put(key,r.clone());return r});
e.waitUntil(net.catch(()=>{}));e.respondWith(caches.match(key,{ignoreSearch:true}).then(r=>r||net))});
