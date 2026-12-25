const V='wd-1798000017';
const SHELL=["/", "/convention/", "/about/", "/circuits/", "/evangelism/", "/news/", "/ministries/", "/media/", "/prayer/", "/library/", "/wesley-centre/", "/give/", "/offline.html", "/manifest.webmanifest", "/assets/logo.jpg", "/assets/bishop.jpg", "/assets/site.js", "/assets/icon-192.png", "/content/books.json", "/content/circuits.json", "/content/convention.json", "/content/devotionals.json", "/content/events.json", "/content/media.json", "/content/news.json", "/content/reflections.json", "/content/site.json", "/content/verses.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==location.origin||u.pathname.startsWith('/admin'))return;
 if(u.pathname.startsWith('/content/')){
  e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r)));return}
 // Network first: always show the latest site; use the saved copy only when offline or very slow.
 if(r.destination==='audio'||r.destination==='video'||r.headers.has('range'))return;
 const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok){const c=res.clone();e.waitUntil(caches.open(V).then(x=>x.put(r,c)))}return res});
 const saved=()=>caches.match(r).then(h=>h||(r.mode==='navigate'?caches.match('/offline.html'):undefined));
 const slow=new Promise(ok=>setTimeout(ok,6000)).then(()=>caches.match(r)).then(h=>h||net);
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(Promise.race([net,slow]).catch(()=>saved().then(h=>h||Response.error())))});
