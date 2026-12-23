const V='kr-kabuk-2',T='kr-harita',A=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kr-')&&x!==V&&x!==T).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const trim=async c=>{const k=await c.keys();if(k.length>4000)await Promise.all(k.slice(0,500).map(x=>c.delete(x)))};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
if(/arcgisonline|openstreetmap|opentopomap/.test(u.hostname)||u.pathname.includes("/elevation-tiles-prod/"))e.respondWith(caches.open(T).then(async c=>{const h=await c.match(r.url);if(h)return h;const n=await fetch(r);if(n.ok){c.put(r.url,n.clone());if(Math.random()<.02)trim(c)}return n}));
else if(u.origin===location.origin)e.respondWith(caches.open(V).then(async c=>{const k=r.mode==='navigate'?'./':r,h=await c.match(k),n=fetch(r.mode==='navigate'?new Request(r.url,{cache:'no-cache'}):r).then(x=>{if(x.ok)c.put(k,x.clone());return x});if(h){n.catch(()=>{});return h}return n}))});
