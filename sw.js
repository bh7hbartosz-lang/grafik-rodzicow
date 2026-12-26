// Aplikacja otwiera sie bez internetu; z internetem zawsze bierze najnowsza wersje.
const C='grafik-1',F=['./','manifest.webmanifest','ikona-180.png','ikona-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('grafik-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 if(e.request.mode==='navigate')e.respondWith((async()=>{const c=await caches.open(C);try{const k=new AbortController(),t=setTimeout(()=>k.abort(),5000),r=await fetch(self.registration.scope,{cache:'no-store',signal:k.signal});clearTimeout(t);if(!r.ok)throw 0;await c.put('./',r.clone());return r}catch(x){return(await c.match('./'))||Response.error()}})());
 else e.respondWith(fetch(e.request).catch(async()=>(await caches.match(e.request))||Response.error()))});
