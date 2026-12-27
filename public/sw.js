const C='ayman-os-13'
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C),html=await (await fetch('./index.html',{cache:'reload'})).text()
const assets=[...html.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g)].map(m=>m[1])
for(const u of [...assets].filter(a=>a.endsWith('.css'))){const css=await (await fetch(u)).text();for(const m of css.matchAll(/url\(\.\/([^)]+\.woff2)\)/g))assets.push('./assets/'+m[1])}
await c.addAll(['./','./index.html','./icon.svg','./wallpaper.jpg','./wall-slate.jpg','./wall-sand.jpg','./developer.jpg','./manifest.webmanifest','./icon-192.png',...assets]);await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))})
