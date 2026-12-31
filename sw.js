const id='sealed-aa2806465d07'
const root=self.registration.scope
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
 const c=await caches.open(id)
 const r=await fetch(root,{cache:'reload',credentials:'omit'})
 if(!r.ok)throw Error('network')
 await c.put(root,r)
 await self.skipWaiting()
})()))
self.addEventListener('activate',ev=>ev.waitUntil(self.clients.claim()))
self.addEventListener('fetch',ev=>{
 const u=new URL(ev.request.url)
 if(ev.request.mode==='navigate'&&u.origin+u.pathname===root)ev.respondWith((async()=>{
  const c=await caches.open(id)
  return await c.match(root)||fetch(ev.request)
 })())
})
