const store='david-d741dc46a5d13a',packs=["media-e394aacc33f26e.json","media-95886a6c096295.json","media-05f3183092f21b.json","media-30e5e0e04ce48d.json","media-b472170693390c.json","media-c5914cac41bb8d.json"]
const root=new URL('./',self.location.href).href
const shell=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(store)
 await cache.addAll(shell.map(p=>new Request(new URL(p,root),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const key of await caches.keys())if(key.startsWith('david-')&&key!==store)await caches.delete(key)
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||url.origin!==location.origin)return
 url.search='';url.hash=''
 const path=url.href===root+'index.html'?root:url.href
 if(!shell.some(p=>new URL(p,root).href===path))return
 e.respondWith(caches.open(store).then(c=>c.match(path)).then(r=>r||fetch(e.request)))
})
self.addEventListener('message',e=>{
 if(e.data!=='verify')return
 e.waitUntil((async()=>{
  const c=await caches.open(store),keys=new Set((await c.keys()).map(r=>r.url))
  const ok=[...shell,...packs].every(path=>keys.has(new URL(path,root).href))
  e.ports[0].postMessage(ok?store:null)
 })())
})
