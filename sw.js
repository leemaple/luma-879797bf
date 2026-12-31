const id='sealed-15c48720fb92'
const root=self.registration.scope
const addresses=[root,root+'index.html',root+'play.html']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(id)
 let r=await fetch(root+'play.html',{cache:'reload',credentials:'omit',referrerPolicy:'no-referrer'})
 if(!r.ok)throw Error('network')
 if(!(await r.clone().text()).includes('15c48720fb92'))throw Error('update pending')
 await c.put(root,r)
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.mode!=='navigate'||!addresses.includes(u.origin+u.pathname))return
 e.respondWith((async()=>{
  const cache=await caches.open(id),cl=await cache.match(root)
  if(!cl)return fetch(e.request)
  // Immediate offline start. The browser checks the worker for a new release.
  return cl
 })())
})

