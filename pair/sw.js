const ver='pair-invite-a30eb26aab10b1be6201',base=new URL('./',location.href).href
const items=['./','poster.jpg','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(ver)
 await c.addAll(items.map(i=>new Request(new URL(i,base),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const k of await caches.keys())if(k.startsWith('pair-invite-')&&k!==ver)await caches.delete(k)
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);url.hash='';url.search=''
 if(e.request.method!=='GET'||!url.href.startsWith(base))return
 const target=url.href===base+'index.html'?base:url.href
 if(!items.some(i=>new URL(i,base).href===target))return
 e.respondWith(caches.open(ver).then(c=>c.match(target)).then(r=>r||fetch(e.request)))
})
