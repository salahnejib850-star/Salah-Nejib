const C='hannayti-v10';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(['./','index.html','manifest.json','icon-192.png','icon-512.png'].map(f=>c.add(new Request(f,{cache:'reload'}))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// pages: network first (updates show at once), saved copy after 3 s or when offline
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||u.searchParams.has('check')||u.pathname.endsWith('admin.html'))return;const page=q.mode=='navigate'&&(u.pathname=='/'||u.pathname.endsWith('/index.html')),key=page?'index.html':q;
const net=fetch(q,{cache:'no-cache'}).then(async r=>{if(r.ok&&!r.redirected)await(await caches.open(C)).put(key,r.clone());return r});
e.waitUntil(net.catch(()=>{}));
const saved=()=>caches.match(key,{ignoreSearch:true});
e.respondWith(page?Promise.race([net,new Promise((_,no)=>setTimeout(no,3000))]).catch(()=>saved().then(r=>r||net)):saved().then(r=>r||net))});
