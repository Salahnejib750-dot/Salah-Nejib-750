const C='taaraf-v2',F=["./", "index.html", "config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!='GET'||!(u.origin==location.origin||u.hostname.startsWith('fonts.')||u.hostname=='cdn.jsdelivr.net'))return;
const net=()=>fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res});
const fresh=r.mode=='navigate'||u.pathname.endsWith('config.js')||u.pathname.endsWith('.webmanifest');
e.respondWith(fresh?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))):caches.match(r).then(x=>x||net()))});
